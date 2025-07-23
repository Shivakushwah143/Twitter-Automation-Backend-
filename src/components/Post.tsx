
interface PostProps {
    id?: number;
    name: string;
    imageUrl: string;
    followers: string;
    time?: string;
    title: string;
}

export default function Post({ imageUrl, name, followers, time, title }: PostProps) {

    return (
        <>
            <div className="flex justify-center items-center h-72 bg-gray-500">
                <div className="p-2 gap-2 items-center bg-white rounded-xl h-48 max-w-96 shadow-md">

                    <div className="flex  m-2 gap-2 items-center">
                        <img
                            src={imageUrl}
                            alt="Profile"
                            className="h-20 w-20 rounded-full"
                        />
                        <div>
                            <h2 className="font-semibold">{name}</h2>
                            <p>{followers}</p>
                            <p>{time || 'just now'}</p>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold ">{title}</p>
                    </div>
                </div>
            </div>

        </>
    )
}
