interface YouTubeEmbedProperties {
    embedId: string
}

export const YouTubeEmbed = (p: YouTubeEmbedProperties) => {
    return <iframe 
        width="560" 
        height="315" 
        src={`https://www.youtube.com/embed/${p.embedId}`}
        title="YouTube Embed" 
        frameBorder="0" 
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        referrerPolicy="strict-origin-when-cross-origin" 
        allowFullScreen>
    </iframe>
}

