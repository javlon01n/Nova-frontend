import { useState } from "react";

const useLikes = () => {
    const likesJson: string | null = localStorage.getItem("likedProducts");
    const currentLikes: string[] = likesJson ? JSON.parse(likesJson) : [];
    const [likedIds, setLikedIds] = useState<Set<string>>(new Set(currentLikes));

    const toggleLike = (id: string) => {
        setLikedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            localStorage.setItem("likedProducts", JSON.stringify(Array.from(next)));
            return next;
        });
    };

    return {
        likedIds,
        toggleLike,
    };
};

export default useLikes;
