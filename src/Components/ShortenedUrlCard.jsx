import UserShortenedUrl from "./UserShortenedUrl";
import Button from "./Button";
import { LuTrash2 } from "react-icons/lu";

const ShortenedUrlCard = ({shortenedUrl, copyLinkToClipboard, deleteLink}) => {
  return (
    <div className="mt-5 space-y-4">
        {shortenedUrl.map(link => (
            <div
                key={link.id}
                className="bg-white p-4 lg:px-7 lg:py-5 rounded-md flex flex-col lg:flex-row items-center justify-between"
            >
                <span className="mb-5 pb-4 border-b border-gray400 lg:border-0 lg:mb-0 lg:pb-0 truncate w-full self-start"> {link.originalURL} </span>

                <div className="gap-4 flex flex-col lg:flex-row items-start lg:items-center w-full lg:w-fit">
                    <a
                        href={link.shortenedURL}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue400 hover:underline text-wrap"
                    >
                        {link.shortenedURL}
                    </a>

                    <button
                        type="button"
                        onClick={() => copyLinkToClipboard(link.id)}
                        className={`rounded-md text-white text-sm lg:text-xs font-medium w-full lg:w-fit lg:px-6 py-3 md:py-2 cursor-pointer hover:opacity-60 transition-opacity duration-500 ease-in-out border-none ${link.copied === true ? 'bg-purple950' : 'bg-blue400'}`}
                    >
                        {link.copied ? "Copied!" : "Copy"}
                    </button>

                    <span
                        onClick={() => deleteLink(link.id)}
                        className="self-center text-xl text-red400 cursor-pointer hover:text-gray900 transition-colors duration-500 ease-in-out"
                    >
                        <LuTrash2 />
                    </span>
                </div>
            </div>
        ))}
    </div>
  )
}

export default ShortenedUrlCard;



/* useEffect(() => {
        const storedLinks = localStorage.getItem("links");
        if (storedLinks) {
            const parsedLinks = JSON.parse(storedLinks);
            if (Array.isArray(parsedLinks)) {
                setShortenedUrl(parsedLinks);
            }
        }
    }, [setShortenedUrl]); */