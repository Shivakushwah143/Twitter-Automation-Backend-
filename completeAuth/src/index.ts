import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import mongoose, { Schema, Document, Model } from "mongoose";
import type { NextFunction, Request, Response } from "express";
import express from "express";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import cors from "cors";
import Razorpay from "razorpay";
import dotenv from "dotenv";


import { body, validationResult } from "express-validator";
// ====== Types & Enums ======
enum Role {
  User = "USER",
  Admin = "ADMIN",
  SuperAdmin = "SUPERADMIN",
}

interface JwtClaims {
  userId: string;
  role: Role;
  iat?: number;
  exp?: number;
}


interface UserDoc extends Document {
  email: string;
  password?: string;
  role: Role;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  username?: string; 
  isActive?: boolean; 
  lastLogin?: Date; 
}
interface AuthRequest extends Request {
  auth?: {
    userId: string;
    role: Role;
    token: string;
  };
}
dotenv.config();

// ====== Config ======

const PORT = process.env.PORT || 4000;
const JWT_USER = process.env.JWT_USER_SECRET || "user_secret";
const JWT_ADMIN = process.env.JWT_ADMIN_SECRET || "admin_secret";
const JWT_SUPERADMIN = process.env.JWT_SUPERADMIN_SECRET || "superadmin_secret";

const EMAIL_CONFIG = {
  service: 'gmail', 
  auth: {
    user: 'shivakushwah144@gmail.com', 
    pass: 'bhhaiphbziefhkbu'     
  }
};

// Create email transporter
const transporter = nodemailer.createTransport(EMAIL_CONFIG);
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_8y3ZPVY63wbEOb',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '2AvPuWJ1Qo18ykqDMDhIwt84',
});
console.log(razorpay)
const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME || "dvcbhvxd6";
const CLOUDINARY_KEY = process.env.CLOUDINARY_KEY || "826743858646868";
const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET || "anY6A_Q9PeU9Mvr8S10Zga3B-Qw";

const val1 = cloudinary.config({
  cloud_name: CLOUDINARY_NAME,
  api_key: CLOUDINARY_KEY,
  api_secret: CLOUDINARY_SECRET,
});
console.log(val1)
// ====== Multer Configuration ======
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});


// ====== Upload to Cloudinary Helper ======
const uploadToCloudinary = async (file: Express.Multer.File): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file.buffer) {
      reject(new Error('File buffer is empty'));
      return;
    }
    
    cloudinary.uploader
      .upload_stream(
        { 
          folder: "oyo-properties",
          transformation: [
            { width: 1200, height: 800, crop: "fill", quality: "auto" }
          ]
        }, 
        (error, result) => {
          if (error) reject(error);
          else resolve(result?.secure_url || "");
        }
      )
      .end(file.buffer);
  });
};
// Verify transporter connection
transporter.verify((error) => {
  if (error) {
    console.error("❌ Email transporter error:", error);
  } else {
    console.log("✅ Email transporter is ready to send emails");
  }
});
mongoose.connect("mongodb://127.0.0.1:27017/authdemo");

// ====== Mongoose User ======
const userSchema = new Schema<UserDoc>({
  email: { type: String, required: true, unique: true },
  password: { type: String, },
  role: { type: String, enum: Object.values(Role), required: true },
  resetPasswordToken:{ type: String, default: null },
  resetPasswordExpires:  { type: Date, default: null } 
});


const User: Model<UserDoc> = mongoose.model<UserDoc>("User", userSchema);

// ====== Property Types & Interfaces ======
type PropertyType = 'home' | 'room' | 'farmhouse';

interface PropertyDoc extends Document {
  title: string;
  description: string;
  type: PropertyType;
  location: string;
  pricePerNight: number;
  images: string[];
  owner: string;
  isApproved: boolean;
  amenities?: string[];
  maxGuests?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface BookingDoc extends Document {
  user: string;
  property: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    paymentStatus: 'pending' | 'paid' | 'pay_at_hotel'; // Add payment status
  paymentMethod?: string; 
  createdAt: Date;
}

interface ReviewDoc extends Document {
  user: string;
  property: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

// ====== Property Schema ======
const propertySchema = new Schema<PropertyDoc>({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Property description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  type: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['home', 'room', 'farmhouse']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  pricePerNight: {
    type: Number,
    required: [true, 'Price per night is required'],
    min: [1, 'Price must be at least 1']
  },
  images: [{
    type: String,
    required: true
  }],
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  } as any,
  isApproved: {
    type: Boolean,
    default: false
  },
  amenities: [String],
  maxGuests: {
    type: Number,
    default: 2,
    min: 1
  }
}, {
  timestamps: true
});

// ====== Booking Schema ======
const bookingSchema = new Schema<BookingDoc>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  } as any,
  property: {
    type: Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  } as any,
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
    paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'pay_at_hotel'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['razorpay', 'pay_at_hotel', 'card', 'upi'],
    default: 'pay_at_hotel'
  }
}, {
  timestamps: true
});

// ====== Review Schema ======
const reviewSchema = new Schema<ReviewDoc>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  } as any,
  property: {
    type: Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  } as any,
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    required: [true, 'Comment is required'],
    maxlength: [500, 'Comment cannot exceed 500 characters']
  }
}, {
  timestamps: true
});

// ====== Create Models ======
const Property: Model<PropertyDoc> = mongoose.model<PropertyDoc>("Property", propertySchema);
const Booking: Model<BookingDoc> = mongoose.model<BookingDoc>("Booking", bookingSchema);
const Review: Model<ReviewDoc> = mongoose.model<ReviewDoc>("Review", reviewSchema);
// ====== Express setup ======
const app = express();
app.use(express.json());
app.use(cookieParser());
const block =app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));


console.log(block)

// ====== JWT Helpers ======
function signToken(userId: string, role: Role): string {
  const secret =
    role === Role.User
      ? JWT_USER
      : role === Role.Admin
      ? JWT_ADMIN
      : JWT_SUPERADMIN;
  return jwt.sign({ userId, role }, secret, { expiresIn: "30d" });
}

function verifyToken(token: string): JwtClaims | null {
  for (const secret of [JWT_SUPERADMIN, JWT_ADMIN, JWT_USER]) {
    try {
      const decoded = jwt.verify(token, secret);
      if (typeof decoded === "string") continue;
      return decoded as JwtClaims;
    } catch {
      continue;
    }
  }
  return null;
}

// ====== Middleware ======
function requireRole(minRole: Role) {
  const roleRank: Record<Role, number> = {
    [Role.User]: 1,
    [Role.Admin]: 2,
    [Role.SuperAdmin]: 3,
  };

  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice("Bearer ".length).trim()
      : req.cookies?.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "Missing token" });
    }

    const claims = verifyToken(token);
    if (!claims) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    if (roleRank[claims.role] < roleRank[minRole]) {
      return res
        .status(403)
        .json({ success: false, message: "Insufficient role" });
    }

    req.auth = { userId: claims.userId, role: claims.role, token };
    next();
  };
}
// ====== Validation Middleware ======
const handleValidationErrors = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
    return;
  }
  next();
};
// ====== Initialize Default SuperAdmin ======
const initializeDefaultSuperAdmin = async () => {
  try {
    const defaultEmail = "shiva@gmail.com";
    const defaultPassword = "1234";
    
    const existingSuperAdmin = await User.findOne({ email: defaultEmail, role: Role.SuperAdmin });
    
    if (!existingSuperAdmin) {
      const hashedPassword = await bcrypt.hash(defaultPassword, 10);
      await User.create({
        email: defaultEmail,
        password: hashedPassword,
        role: Role.SuperAdmin
      });
      console.log("✅ Default SuperAdmin created:");
      console.log(`   Email: ${defaultEmail}`);
      console.log(`   Password: ${defaultPassword}`);
      console.log("   Please change this password after first login!");
    }
  } catch (error) {
    console.error("❌ Error creating default SuperAdmin:", error);
  }
};

// ====== Routes ======
// User signup/login → cookie
app.post("/auth/user", async (req: Request, res: Response) => {
  const { email } = req.body;
  console.log(req.body)
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({ email, role: Role.User });
  }
  const token = signToken(user.id, Role.User);
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });
  res.json({ success: true, message: "User signed in", id: user.id });
});
// Add this to your backend
app.get("/auth/verify", (req: Request, res: Response) => {
  // Check if user has a valid cookie
  const token = req.cookies.token;
  if (!token) {
    return res.json({ authenticated: false });
  }
  
  try {
    // Verify the token
    const decoded = verifyToken(token);
    res.json({ authenticated: true, user: decoded });
  } catch (error) {
    res.json({ authenticated: false });
  }
});
// reset start
// 1. Request Password Reset (for all roles)
app.post("/auth/forgot-password", async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      // Don't reveal if email exists or not for security
      return res.json({ 
        success: true, 
        message: "If the email exists, a reset link has been sent" 
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(20).toString("hex");
    const resetTokenExpiry = Date.now() + 3600000; // 1 hour

    // Save token to user - disable validation since we're not updating password
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(resetTokenExpiry);
    await user.save({ validateBeforeSave: false }); // ADD THIS OPTION

    // Create reset URL (for testing - in production, use your frontend URL)
    const resetUrl = `http://localhost:4000/auth/reset-password/${resetToken}`;

    // Send email (in production, use a proper email template)
    const mailOptions = {
      to: user.email,
      from: EMAIL_CONFIG.auth.user,
      subject: "Password Reset Request",
      text: `You are receiving this because you requested a password reset.\n\n
        Please click on the following link to reset your password:\n\n
        ${resetUrl}\n\n
        If you did not request this, please ignore this email.\n`
    };

    await transporter.sendMail(mailOptions);

    res.json({ 
      success: true, 
      message: "If the email exists, a reset link has been sent" 
    });
  } catch (error) {
    console.error("Password reset error:", error);
    res.status(500).json({ success: false, message: "Error processing request" });
  }
});

// 2. Reset Password (for all roles)
app.post("/auth/reset-password/:token", async (req: Request, res: Response) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Find user with valid reset token
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ 
        success: false, 
        message: "Password reset token is invalid or has expired" 
      });
    }

    // Hash new password and update user
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    user.resetPasswordToken 
    user.resetPasswordExpires 
    await user.save();

    // Send confirmation email
    const mailOptions = {
      to: user.email,
      from: EMAIL_CONFIG.auth.user,
      subject: "Password Reset Confirmation",
      text: `Your password has been successfully reset.\n\n
        If you did not perform this action, please contact support immediately.\n`
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Password has been reset successfully" });
  } catch (error) {
    console.error("Password reset error:", error);
    res.status(500).json({ success: false, message: "Error resetting password" });
  }
});

// Admin login → JSON token
app.post("/auth/admin/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  console.log(req.body)
  const admin = await User.findOne({ email, role: Role.Admin });
  if (!admin) {
    return res.status(401).json({ success: false, message: "Admin not found" });
  }
  
  const isValidPassword = await bcrypt.compare(password, admin.password as any);
  if (!isValidPassword) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
  
  const token = signToken(admin.id, Role.Admin);
  res.json({ success: true, token });
});

// SuperAdmin login → JSON token
app.post("/auth/superadmin/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  
  const superadmin = await User.findOne({ email, role: Role.SuperAdmin });
  if (!superadmin) {
    return res.status(401).json({ success: false, message: "SuperAdmin not found" });
  }
  
  const isValidPassword = await bcrypt.compare(password, superadmin.password as any);
  if (!isValidPassword) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }
  
  const token = signToken(superadmin.id, Role.SuperAdmin);
  res.json({ success: true, token });
});

// Only SuperAdmins can create new Admins
app.post("/admin/create", requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;
  
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }
  
  // Hash password and create admin
  const hashedPassword = await bcrypt.hash(password, 10);
  const admin = await User.create({ email, password: hashedPassword, role: Role.Admin });
  
  res.json({ success: true, message: "Admin account created", id: admin.id });
});

// Only SuperAdmins can create new SuperAdmins
app.post("/superadmin/create", requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;
  
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }
  
  // Hash password and create superadmin
  const hashedPassword = await bcrypt.hash(password, 10);
  const superadmin = await User.create({ email, password: hashedPassword, role: Role.SuperAdmin });
  
  res.json({ success: true, message: "SuperAdmin account created", id: superadmin.id });
});

// Get all users (SuperAdmin only)
app.get("/admin/users", requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  try {
    const users = await User.find({}, { password: 0 }); // Exclude passwords from response
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching users" });
  }
});
// ====== Remove Admin (SuperAdmin only) ======
app.delete('/admin/:id', requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  try {
    const adminId = req.params.id;
    const admin = await User.findById(adminId);
    
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin not found'
      });
    }
    
    if (![Role.Admin, Role.SuperAdmin].includes(admin.role)) {
      return res.status(400).json({
        success: false,
        message: 'User is not an admin'
      });
    }
   
    await User.findByIdAndDelete(adminId);
    
    res.json({
      success: true,
      message: 'Admin removed successfully'
    });
  } catch (error: any) {
    console.error('Remove admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to remove admin',
      error: error.message
    });
  }
});

//  user DashBord Endpoint
// ====== User Dashboard ======
app.get('/dashboard/user', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const totalBookings = await Booking.countDocuments({ user: req.auth!.userId });
    const activeBookings = await Booking.countDocuments({ 
      user: req.auth!.userId, 
      status: { $in: ['pending', 'confirmed'] }
    });
    const completedBookings = await Booking.countDocuments({ 
      user: req.auth!.userId, 
      status: 'completed' 
    });

    const recentBookings = await Booking.find({ user: req.auth!.userId })
      .populate('property', 'title location images pricePerNight')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        stats: {
          totalBookings,
          activeBookings,
          completedBookings
        },
        recentBookings
      }
    });
  } catch (error: any) {
    console.error('User dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message
    });
  }
});
// ====== Admin Dashboard ======
app.get('/dashboard/admin', requireRole(Role.Admin), async (req: AuthRequest, res: Response) => {
  try {
    const isSuperAdmin = req.auth!.role === Role.SuperAdmin;
    
    // For regular admins, only show their properties. SuperAdmins see all.
    const propertyFilter = isSuperAdmin ? {} : { owner: req.auth!.userId };
    
    const totalProperties = await Property.countDocuments(propertyFilter);
    const approvedProperties = await Property.countDocuments({ 
      ...propertyFilter, 
      isApproved: true 
    });
    const pendingProperties = await Property.countDocuments({ 
      ...propertyFilter, 
      isApproved: false 
    });

    // Get property IDs for booking filter
    const adminPropertyIds = await Property.find(propertyFilter).distinct('_id');
    
    const totalBookings = await Booking.countDocuments({ 
      property: { $in: adminPropertyIds } 
    });
    const pendingBookings = await Booking.countDocuments({ 
      property: { $in: adminPropertyIds },
      status: 'pending' 
    });
    const confirmedBookings = await Booking.countDocuments({ 
      property: { $in: adminPropertyIds },
      status: 'confirmed' 
    });

    const recentBookings = await Booking.find({ property: { $in: adminPropertyIds } })
      .populate('user', 'email')
      .populate('property', 'title location')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        stats: {
          totalProperties,
          approvedProperties,
          pendingProperties,
          totalBookings,
          pendingBookings,
          confirmedBookings
        },
        recentBookings
      }
    });
  } catch (error: any) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message
    });
  }
});

// ====== Get User Profile ======
app.get('/profile', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.auth!.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: {
        user: {
          id: user._id,
          email: user.email,
          username: user.username,
          role: user.role,
          isActive: user.isActive,
          lastLogin: user.lastLogin,
          
        }
      }
    });
  } catch (error: any) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
      error: error.message
    });
  }
});

// ====== Protected Routes ======
app.get(
  "/user/dashboard",
  requireRole(Role.User),
  (req: AuthRequest, res: Response) => {
    res.json({ message: `Welcome User ${req.auth?.userId}` });
  }
);

app.get(
  "/admin/panel",
  requireRole(Role.Admin),
  (req: AuthRequest, res: Response) => {
    res.json({ message: `Welcome Admin ${req.auth?.userId}` });
  }
);

app.get(
  "/superadmin/controls",
  requireRole(Role.SuperAdmin),
  (req: AuthRequest, res: Response) => {
    res.json({ message: `Welcome SuperAdmin ${req.auth?.userId}` });
  }
);

// ====== Property Management Routes ======

// Create Property (Admin only)
app.post('/properties', requireRole(Role.Admin), 
  upload.array('images', 10), async (req: AuthRequest, res: Response) => {
  try {
    const files = req.files as Express.Multer.File[];
    
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one image is required'
      });
    }
    
    // Upload images to Cloudinary
    const imageUploadPromises = files.map(file => uploadToCloudinary(file));
    const imageUrls = await Promise.all(imageUploadPromises);
    
    const {
      title,
      description,
      type,
      location,
      pricePerNight,
      maxGuests,
      amenities
    } = req.body;
    
    const property = new Property({
      title,
      description,
      type,
      location,
      pricePerNight: Number(pricePerNight),
      images: imageUrls,
      owner: req.auth!.userId, 
      maxGuests: maxGuests ? Number(maxGuests) : 2,
      amenities: amenities ? JSON.parse(amenities) : []
    });
    
    await property.save();
    
    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: { property }
    });
  } catch (error: any) {
    console.error('Create property error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create property',
      error: error.message
    });
  }
});

// Get All Properties (Public with filters)
app.get('/properties', async (req: Request, res: Response) => {
  try {
    const {
      location,
      minPrice,
      maxPrice,
      type,
      page = 1,
      limit = 10
    } = req.query;
    
    console.log(req.query)
    // Build filter query - only show approved properties
    const filter: any = { isApproved: true };
    
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }
    
    if (type) {
      filter.type = type;
    }
    
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = Number(maxPrice);
    }
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const properties = await Property.find(filter)
      .populate('owner', 'email') // Only show owner's email
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    
    const total = await Property.countDocuments(filter);
    
    res.json({
      success: true,
      data: {
        properties,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalProperties: total,
          hasNext: Number(page) * Number(limit) < total,
          hasPrev: Number(page) > 1
        }
      }
    });
  } catch (error: any) {
    console.error('Get properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch properties',
      error: error.message
    });
  }
});

// Get Single Property (Public)
app.get('/properties/:id', async (req: Request, res: Response) => {
  try {
    const property = await Property.findOne({ 
      _id: req.params.id, 
      isApproved: true 
    }).populate('owner', 'email');
    
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    res.json({
      success: true,
      data: { property }
    });
  } catch (error: any) {
    console.error('Get property error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch property',
      error: error.message
    });
  }
});

// Get Admin's Properties (Admin only)
app.get('/admin/properties', requireRole(Role.Admin), async (req: AuthRequest, res: Response) => {
  try {
    const filter = req.auth!.role === Role.SuperAdmin 
      ? {} // SuperAdmin can see all properties
      : { owner: req.auth!.userId }; // Admin sees only their properties
    
    const properties = await Property.find(filter)
      .populate('owner', 'email')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: { properties }
    });
  } catch (error: any) {
    console.error('Get admin properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch properties',
      error: error.message
    });
  }
});

// Approve Property (SuperAdmin only)
app.put('/properties/:id/approve', requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  try {
    const property = await Property.findById(req.params.id);
    
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }
    
    property.isApproved = !property.isApproved;
    await property.save();
    
    res.json({
      success: true,
      message: `Property ${property.isApproved ? 'approved' : 'unapproved'} successfully`,
      data: { property }
    });
  } catch (error: any) {
    console.error('Approve property error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to approve property',
      error: error.message
    });
  }
});

// // ====== Booking Creation (Users only) ======
// app.post('/bookings', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
//   try {
//     const { propertyId, startDate, endDate } = req.body;

//     // Check if property exists and is approved
//     const property = await Property.findById(propertyId);
//     if (!property || !property.isApproved) {
//       return res.status(404).json({
//         success: false,
//         message: 'Property not found or not approved'
//       });
//     }

//     // Check for booking conflicts
//     const existingBooking = await Booking.findOne({
//       property: propertyId,
//       status: { $in: ['pending', 'confirmed'] },
//       $or: [
//         { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } }
//       ]
//     });

//     if (existingBooking) {
//       return res.status(409).json({
//         success: false,
//         message: 'Property already booked for these dates'
//       });
//     }

//     // Calculate total price
//     const nights = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
//     const totalPrice = nights * property.pricePerNight;

//     // Create booking
//     const booking = new Booking({
//       user: req.auth!.userId,
//       property: propertyId,
//       startDate: new Date(startDate),
//       endDate: new Date(endDate),
//       totalPrice,
//       status: 'pending'
//     });

//     await booking.save();
//     await booking.populate('property', 'title location images pricePerNight');

//     res.status(201).json({
//       success: true,
//       message: 'Booking created successfully',
//       data: { booking }
//     });
//   } catch (error: any) {
//     console.error('Create booking error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to create booking',
//       error: error.message
//     });
//   }
// });
// ====== Update Booking Creation Endpoint ======
app.post('/bookings', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const { propertyId, startDate, endDate, paymentMethod = 'pay_at_hotel' } = req.body;

    // Validate payment method
    const validPaymentMethods = ['razorpay', 'pay_at_hotel', 'card', 'upi'];
    if (!validPaymentMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method'
      });
    }

    // Check if property exists and is approved
    const property = await Property.findById(propertyId);
    if (!property || !property.isApproved) {
      return res.status(404).json({
        success: false,
        message: 'Property not found or not approved'
      });
    }

    // Check for booking conflicts
    const existingBooking = await Booking.findOne({
      property: propertyId,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } }
      ]
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: 'Property already booked for these dates'
      });
    }

    // Calculate total price
    const nights = Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * property.pricePerNight;

    // Set payment status based on method
    const paymentStatus = paymentMethod === 'pay_at_hotel' ? 'pay_at_hotel' : 'pending';

    // Create booking
    const booking = new Booking({
      user: req.auth!.userId,
      property: propertyId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      totalPrice,
      status: 'pending',
      paymentStatus,
      paymentMethod
    });

    await booking.save();
    await booking.populate('property', 'title location images pricePerNight');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: { booking }
    });
  } catch (error: any) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: error.message
    });
  }
});
// ====== Update Payment Status ======
app.put('/bookings/:id/payment', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.auth!.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only update your own bookings'
      });
    }

    // Validate payment status
    const validPaymentStatuses = ['pending', 'paid', 'pay_at_hotel'];
    if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status'
      });
    }

    // Validate payment method
    const validPaymentMethods = ['razorpay', 'pay_at_hotel', 'card', 'upi'];
    if (paymentMethod && !validPaymentMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method'
      });
    }

    // Update fields
    if (paymentStatus) booking.paymentStatus = paymentStatus;
    if (paymentMethod) booking.paymentMethod = paymentMethod;

    await booking.save();

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: { booking }
    });
  } catch (error: any) {
    console.error('Update payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update payment status',
      error: error.message
    });
  }
});

// ====== Cancel Booking (User who booked it or Admin) ======
app.delete('/bookings/:id', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId);
    console.log( bookingId)
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user is booking owner or admin/superadmin
    const isOwner = booking.user.toString() === req.auth!.userId;
    const isAdminOrSuperAdmin = [Role.Admin, Role.SuperAdmin].includes(req.auth!.role);

    if (!isOwner && !isAdminOrSuperAdmin) {
      return res.status(403).json({
        success: false,
        message: 'You can only cancel your own bookings'
      });
    }

    // Check if booking can be cancelled
    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    if (booking.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel completed booking'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: { booking }
    });
  } catch (error: any) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel booking',
      error: error.message
    });
  }
});
// ====== Get User's Bookings (Authenticated Users) ======
app.get('/user/bookings', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await Booking.find({ user: req.auth!.userId })
      .populate('property', 'title location images pricePerNight')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { bookings }
    });
  } catch (error: any) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message
    });
  }
});

// ====== Get All Bookings (Admin only - for their properties) ======
app.get('/admin/bookings', requireRole(Role.Admin), async (req: AuthRequest, res: Response) => {
  try {
    // Admin can only see bookings for their own properties
    const adminProperties = await Property.find({ owner: req.auth!.userId });
    const propertyIds = adminProperties.map(p => p._id);

    const bookings = await Booking.find({ property: { $in: propertyIds } })
      .populate('property', 'title location')
      .populate('user', 'email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { bookings }
    });
  } catch (error: any) {
    console.error('Get admin bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookings',
      error: error.message
    });
  }
});
// ====== Update Booking Status (Admin only) ======
app.put('/bookings/:id/status', requireRole(Role.Admin), async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    // Validate status
    const validStatuses = ['confirmed', 'cancelled', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be: confirmed, cancelled, or completed'
      });
    }

    const booking = await Booking.findById(bookingId).populate('property');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if admin owns this property
    const property = await Property.findById(booking.property);
    if (!property || property.owner.toString() !== req.auth!.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this booking'
      });
    }

    booking.status = status;
    await booking.save();

    res.json({
      success: true,
      message: `Booking ${status} successfully`,
      data: { booking }
    });
  } catch (error: any) {
    console.error('Update booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update booking',
      error: error.message
    });
  }
});

// ====== Create Razorpay Order ======
app.post('/bookings/:id/create-razorpay-order', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId).populate('property');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.auth!.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only create orders for your own bookings'
      });
    }

    // Check if booking is already paid
    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already paid'
      });
    }

    // Create Razorpay order
    const options = {
      amount: Math.round(booking.totalPrice * 100), // amount in paise
      currency: "INR",
      receipt: `booking_${bookingId}`,
      notes: {
        bookingId: bookingId,
        userId: req.auth!.userId,
         propertyId: (booking.property as any)._id?.toString() || booking.property.toString()
      }
    };

  // Quick fix - use type assertion
const order: any = await razorpay.orders.create(options as any);

// Now you can safely access properties
res.json({
  success: true,
  message: 'Razorpay order created successfully',
  data: {
    order: {
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt
    },
    key: process.env.RAZORPAY_KEY_ID,
    booking: {
      id: booking._id,
      totalPrice: booking.totalPrice,
      property: booking.property
    }
  }
});
  } catch (error: any) {
    console.error('Create Razorpay order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create Razorpay order',
      error: error.message
    });
  }
});

// ====== Verify Razorpay Payment ======
app.post('/bookings/:id/verify-payment', requireRole(Role.User), async (req: AuthRequest, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.auth!.userId) {
      return res.status(403).json({
        success: false,
        message: 'You can only verify payments for your own bookings'
      });
    }

    // Verify payment signature - FIXED: Use imported crypto
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'test_secret')
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Payment successful
      booking.paymentStatus = 'paid';
      booking.paymentMethod = 'razorpay';
      booking.status = 'confirmed'; // Auto-confirm on successful payment
      await booking.save();

      res.json({
        success: true,
        message: 'Payment verified successfully',
        data: {
          booking,
          paymentId: razorpay_payment_id
        }
      });
    } else {
      // Payment failed
      res.status(400).json({
        success: false,
        message: 'Payment verification failed'
      });
    }
  } catch (error: any) {
    console.error('Verify payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify payment',
      error: error.message
    });
  }
});
// For testing - generate a mock signature
const testOrderId = "order_RCD1PfnMTyJifz";
const testPaymentId = "pay_ABC123XYZ";
const testSecret = process.env.RAZORPAY_KEY_SECRET || 'test_secret';

const testSignature = crypto
  .createHmac('sha256', testSecret)
  .update(testOrderId + "|" + testPaymentId)
  .digest('hex');

console.log('Test signature:', testSignature);

// ====== Search Properties ======
app.get('/search', async (req: Request, res: Response) => {
  try {
    const {
      location,
      minPrice,
      maxPrice,
      type,
      guests,
      page = 1,
      limit = 12
    } = req.query;

    // Build search query - only show approved properties
    const filter: any = { isApproved: true };

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (type) {
      filter.type = type;
    }

    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerNight.$lte = Number(maxPrice);
    }

    if (guests) {
      filter.maxGuests = { $gte: Number(guests) };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const properties = await Property.find(filter)
      .populate('owner', 'email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Property.countDocuments(filter);

    res.json({
      success: true,
      data: {
        properties,
        pagination: {
          currentPage: Number(page),
          totalPages: Math.ceil(total / Number(limit)),
          totalProperties: total,
          hasNext: Number(page) * Number(limit) < total,
          hasPrev: Number(page) > 1
        }
      }
    });
  } catch (error: any) {
    console.error('Search properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message
    });
  }
});

// ====== Check Property Availability ======
app.get('/properties/:id/availability', async (req: Request, res: Response) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Start date and end date are required'
      });
    }

    const property = await Property.findOne({ 
      _id: req.params.id, 
      isApproved: true 
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    const start = new Date(startDate as string);
    const end = new Date(endDate as string);

    // Check for conflicting bookings
    const conflictingBookings = await Booking.find({
      property: req.params.id,
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { startDate: { $lte: end }, endDate: { $gte: start } }
      ]
    });

    const isAvailable = conflictingBookings.length === 0;
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * property.pricePerNight;

    res.json({
      success: true,
      data: {
        isAvailable,
        property: {
          id: property._id,
          title: property.title,
          pricePerNight: property.pricePerNight
        },
        bookingDetails: {
          startDate: start,
          endDate: end,
          nights,
          totalPrice
        }
      }
    });
  } catch (error: any) {
    console.error('Check availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to check availability',
      error: error.message
    });
  }
});
// ====== Get Popular Destinations ======
app.get('/destinations', async (req: Request, res: Response) => {
  try {
    const destinations = await Property.aggregate([
      { $match: { isApproved: true } },
      {
        $group: {
          _id: '$location',
          propertyCount: { $sum: 1 },
          avgPrice: { $avg: '$pricePerNight' },
          minPrice: { $min: '$pricePerNight' }
        }
      },
      { $sort: { propertyCount: -1 } },
      { $limit: 8 },
      {
        $project: {
          location: '$_id',
          propertyCount: 1,
          avgPrice: { $round: ['$avgPrice', 2] },
          minPrice: 1,
          _id: 0
        }
      }
    ]);

    res.json({
      success: true,
      data: { destinations }
    });
  } catch (error: any) {
    console.error('Get destinations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch destinations',
      error: error.message
    });
  }
});

// ====== SuperAdmin Dashboard ======
app.get('/dashboard/superadmin', requireRole(Role.SuperAdmin), async (req: AuthRequest, res: Response) => {
  try {
    // Get total counts
    const totalUsers = await User.countDocuments({ role: Role.User });
    const totalAdmins = await User.countDocuments({ role: Role.Admin });
    const totalSuperAdmins = await User.countDocuments({ role: Role.SuperAdmin });
    const totalProperties = await Property.countDocuments();
    const approvedProperties = await Property.countDocuments({ isApproved: true });
    const pendingProperties = await Property.countDocuments({ isApproved: false });
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();

    // Revenue statistics (only completed bookings)
    const revenueStats = await Booking.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalPrice' },
          avgBookingValue: { $avg: '$totalPrice' },
          totalCompletedBookings: { $sum: 1 }
        }
      }
    ]);

    // Booking status breakdown
    const bookingStatusStats = await Booking.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent activities (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const recentUsers = await User.countDocuments({ 
      createdAt: { $gte: oneWeekAgo } 
    });
    
    const recentProperties = await Property.countDocuments({ 
      createdAt: { $gte: oneWeekAgo } 
    });
    
    const recentBookings = await Booking.countDocuments({ 
      createdAt: { $gte: oneWeekAgo } 
    });

    // Latest bookings for review
    const latestBookings = await Booking.find()
      .populate('user', 'email')
      .populate('property', 'title location')
      .sort({ createdAt: -1 })
      .limit(10);

    // Latest properties for approval
    const latestProperties = await Property.find({ isApproved: false })
      .populate('owner', 'email')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        overview: {
          users: {
            total: totalUsers,
            admins: totalAdmins,
            superAdmins: totalSuperAdmins,
            recent: recentUsers
          },
          properties: {
            total: totalProperties,
            approved: approvedProperties,
            pending: pendingProperties,
            recent: recentProperties
          },
          bookings: {
            total: totalBookings,
            recent: recentBookings
          },
          reviews: {
            total: totalReviews
          }
        },
        revenue: revenueStats[0] || { 
          totalRevenue: 0, 
          avgBookingValue: 0, 
          totalCompletedBookings: 0 
        },
        bookingStatus: bookingStatusStats.reduce((acc, stat) => {
          acc[stat._id] = stat.count;
          return acc;
        }, {} as Record<string, number>),
        latest: {
          bookings: latestBookings,
          propertiesPendingApproval: latestProperties
        }
      }
    });
  } catch (error: any) {
    console.error('SuperAdmin dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch SuperAdmin dashboard data',
      error: error.message
    });
  }
});
// ====== Update Admin Dashboard ======
app.get('/dashboard/admin', requireRole(Role.Admin), async (req: AuthRequest, res: Response) => {
  try {
    const isSuperAdmin = req.auth!.role === Role.SuperAdmin;
    
    let propertyFilter = {};
    let bookingFilter = {};

    if (!isSuperAdmin) {
      // Regular admin - only their properties
      propertyFilter = { owner: req.auth!.userId };
      const adminPropertyIds = await Property.find(propertyFilter).distinct('_id');
      bookingFilter = { property: { $in: adminPropertyIds } };
    }
    // SuperAdmin gets empty filters (all data)

    const totalProperties = await Property.countDocuments(propertyFilter);
    const approvedProperties = await Property.countDocuments({ 
      ...propertyFilter, 
      isApproved: true 
    });
    const pendingProperties = await Property.countDocuments({ 
      ...propertyFilter, 
      isApproved: false 
    });

    const totalBookings = await Booking.countDocuments(bookingFilter);
    const pendingBookings = await Booking.countDocuments({ 
      ...bookingFilter, 
      status: 'pending' 
    });
    const confirmedBookings = await Booking.countDocuments({ 
      ...bookingFilter, 
      status: 'confirmed' 
    });

    const recentBookings = await Booking.find(bookingFilter)
      .populate('user', 'email')
      .populate('property', 'title location')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        userType: isSuperAdmin ? 'SuperAdmin' : 'Admin',
        stats: {
          totalProperties,
          approvedProperties,
          pendingProperties,
          totalBookings,
          pendingBookings,
          confirmedBookings
        },
        recentBookings
      }
    });
  } catch (error: any) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message
    });
  }
});
// ====== Get Featured Properties ======
app.get('/featured', async (req: Request, res: Response) => {
  try {
    const properties = await Property.find({ isApproved: true })
      .populate('owner', 'email')
      .limit(6)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { properties }
    });
  } catch (error: any) {
    console.error('Get featured properties error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured properties',
      error: error.message
    });
  }
});

// ====== Start Server ======
app.listen(PORT, async () => {
  await initializeDefaultSuperAdmin();
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});