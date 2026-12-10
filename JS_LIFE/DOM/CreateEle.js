// let head=document.createElement('h1')
// head.innerText='Welcome to the python world'

//push the data to html
// document.body.append(head)      //insert after the script tag


//*vedio tag
// let video=document.createElement('video')
// video.innerHTML="<source src='https://cdn.pixabay.com/video/2026/11/03/386858_tiny.mp4' type='video/mp4'></source>"
// video.setAttribute('controls', '')
// video.setAttribute('height', '500')
// video.setAttribute('width', '500')
// video.setAttribute('autoplay', '')
// video.setAttribute('muted', '')
// video.setAttribute('preload', 'none')
// document.body.append(video)


//*multipe source in video tag
// let video=document.createElement('video')
// video.innerHTML="<source src='https://cdn.pixabay.com/video/2026/11/03/386858_tiny.mp4' type='video/mp4'></source><source src='https://cdn.pixabay.com/video/2026/11/09/388064_large.mp4' type='video/mp4'></source><source src='https://cdn.pixabay.com/video/2026/10/14/382582_large.mp4' type='video/mp4'></source>"
// video.setAttribute('controls', '')
// video.setAttribute('height', '500')
// video.setAttribute('width', '500')
// video.setAttribute('autoplay', '')
// video.setAttribute('muted', '')
// video.setAttribute('preload', 'none')
// document.body.append(video)


//*source inside multiple h1
let s=document.createElement('section')
// s.innerHTML="<h1>hello world 1</h1><h1>hello world 2</h1><h1>hello world 3</h1>"
s.innerHTML="<span>hello world 1</span><span>hello world 2</span><span>hello world 3</span>"
s.style.color='blue'
s.style.display='flex'
s.style .flexDirection='column'
s.style.justifyContent='center'
s.style.alignItems='center'
document.body.append(s)