import { useState, useEffect } from 'react';
import { fetchData } from '../fetchData';

const useMedia = () => {
    const [mediaArray, setMediaArray] = useState([]);

    const getMedia = async () => {
        try {
            const mediaData = await fetchData(
                import.meta.env.VITE_MEDIA_API + '/media'
            );

            const newData = await Promise.all(
                mediaData.map(async (item) => {
                    const result = await fetchData(
                        import.meta.env.VITE_AUTH_API + '/users/' + item.user_id
                    );
                    return { ...item, username: result.username };
                })
            );

            setMediaArray(newData);
        } catch (error) {
            console.error('Error fetching media:', error);
        }
    };

    useEffect(() => {
        getMedia();
    }, []);

    return { mediaArray };
};

export { useMedia };