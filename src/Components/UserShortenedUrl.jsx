import { useState } from 'react';

const UserShortenedUrl = () => {
    const [shortenedUrl, setShortenedUrl] = useState(() => {
        const savedURL = localStorage.getItem("links");
        return savedURL ? JSON.parse(savedURL) : [];
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const shortenLinkURL = async (url) => {
        if (!url) {
            setError("Please add a link");
            return;
        };
        
        try {
            setError("");
            setLoading(true);
            
            const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`);
            const result = await response.text();
            if (!result.startsWith("http")) {
                throw new Error("Invalid URL");
            };
            
            const newLink = {
                id: Date.now(),
                originalURL: url,
                shortenedURL: result,
                copied: false,
            };

            const updatedLinks = [newLink, ...shortenedUrl];
            setShortenedUrl(updatedLinks);
            localStorage.setItem("links", JSON.stringify(updatedLinks));
        } catch (error) {
            setError('Something went wrong. Try again!')
            console.error(error)
        } finally {
            setLoading(false);
        };
    };

    //COPY LINK IN CLIPBOARD
    const copyLinkToClipboard = (id) => {
        const copyLink = shortenedUrl.map(link => {
            if (link.id === id) {
                navigator.clipboard.writeText(link.shortenedURL);
                return { ...link, copied: true };
            }
            return { ...link, copied: false };
        });
        setShortenedUrl(copyLink);
    }

    //DELETE LINK
    const deleteLink = (id) => {
        const updatedLinks = shortenedUrl.filter(link => link.id !== id);
        setShortenedUrl(updatedLinks);
        localStorage.setItem("links", JSON.stringify(updatedLinks));
    }

  return {shortenLinkURL, loading, error, shortenedUrl, copyLinkToClipboard, deleteLink}
}

export default UserShortenedUrl;