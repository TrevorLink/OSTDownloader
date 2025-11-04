async function getTrack(url, filter=null) {
  let response = await fetch(url);
  let html = await response.text();
  
  let parser = new DOMParser();
  let doc = parser.parseFromString(html, "text/html");
  
  // Filter for specific filetype
  if (filter !== null) {
    for (element of doc.getElementsByTagName('a')) {
      if (element.href.endsWith(filter)) {
      	return element.href;
      }
    }
    return false; // Filetype not found
  }
  
  // Return audio player's source
  return doc.getElementsByTagName('audio')[0]?.src || false;
}


async function getAllTracks(newTabTimeout=3000, filetypeFilter=null) {
  if (!document.URL.startsWith("https://downloads.khinsider.com/game-soundtracks/album/")) {
    console.log("Please use this script at 'https://downloads.khinsider.com/game-soundtracks/album/*' ");
    return false;
  }

  let trackList = document.getElementById('songlist');
  let trackListElements = trackList.getElementsByTagName('a');
  
  console.log(`Start getting soundtrack: ${document.URL}`);
  
  const trackLinks = new Set();
  const promises = [];
  
  for (const element of trackListElements) {
    const href = element.href;
    if (!trackLinks.has(href)) {
      trackLinks.add(href);
      promises.push(getTrack(href, filetypeFilter));
    }
  }
  
  const results = await Promise.all(promises);
  
  const validUrls = results.filter(url => url !== false);
  
  const urlsText = validUrls.join('\n');
  
  console.log(urlsText); 
  
  return validUrls;
}
