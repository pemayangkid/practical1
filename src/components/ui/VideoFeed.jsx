'use client';
import VideoCard from "./VideoCard";

// Sample data for our feed
const DUMMY_POSTS = [
    {
        id: '1',
        username: '@pemayangzom',
        caption: 'Check out this cool video! #trending #tiktok #viral #bhutanese',
        audio: 'original Sounds - User1',
        likes: 1234,
        comments: 432,
        shares: 89
    },
    {
        id: '2',
        username: '@dekdey',
        caption: 'Learning to dance #dance #fun #trending #friends',
        audio: 'Popular Song - Artist',
        likes: 5678,
        comments: 321,
        shares: 52
    },
    {
        id: '3',
        username: '@larazaza',
        caption: 'Beautiful sunset today! #Nature #Sunset #Vibes',
        audio: 'midnightsun - lara',
        likes: 2468,
        comments: 135, 
        shares: 46
    }
];

export default function VideoFeed () {
    return (
        <div className="max-w-550px mx-auto">
            {DUMMY_POSTS.map((post) => (
                <VideoCard key= {post.id} post={post} />
            ))}
        </div>
    );
}