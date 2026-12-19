import { useEffect, useState } from "react";

const readLikes = (storageKey: string): Set<string> => {
    const likesJson: string | null = localStorage.getItem(storageKey);
    return new Set(likesJson ? JSON.parse(likesJson) : []);
};

const useLikes = (memberId?: string | null) => {
    const storageKey = memberId ? `likedProducts_${memberId}` : "likedProducts_guest";

    const [likedIds, setLikedIds] = useState<Set<string>>(() => readLikes(storageKey));

    // switching accounts (login/logout/different user) must show that account's own likes
    useEffect(() => {
        setLikedIds(readLikes(storageKey));
    }, [storageKey]);

    const toggleLike = (id: string) => {
        setLikedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            localStorage.setItem(storageKey, JSON.stringify(Array.from(next)));
            return next;
        });
    };

    return {
        likedIds,
        toggleLike,
    };
};

export default useLikes;
