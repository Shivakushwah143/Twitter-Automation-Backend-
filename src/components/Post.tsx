
export default function Post({ imageUrl, mainImg, name, followers, time, title }: PostProps) {
  return (
    <div className="max-w-md mx-auto my-4">
      <div className="p-4 bg-white rounded-lg shadow-md">
       
        <div className="flex items-center gap-3 mb-3">
          <img
            src={imageUrl}
            alt="Profile"
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-lg">{name}</h2>
            <div className="flex gap-2 text-sm text-gray-600">
              <span>{followers}</span>
              <span>•</span>
              <span>{time || 'just now'}</span>
            </div>
          </div>
        </div>

        <p className="font-medium mb-3">{title}</p>

        <div className="overflow-hidden rounded-lg">
          <img 
            src={mainImg} 
            alt="Post content" 
            className="w-full h-auto max-h-96 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
