const video = document.getElementById("video");
const msg = document.getElementById("msg");
const funny = new Audio("funny.mp3");
const funny2 = new Audio("funny2.mp3");

async function startVideo() {
  const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
  video.srcObject = stream;
}

async function init() {
  // 👇 text same, but no TTS
  msg.textContent = "oye ! bkl ye sirf fun ke liye hai only kahi pata chala gaand foola diya hai 😄";
  funny.play(); // play funny.mp3 instead of speaking

  const modelURL = "https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js/weights";
  await faceapi.nets.tinyFaceDetector.loadFromUri(modelURL);
  await faceapi.nets.faceLandmark68Net.loadFromUri(modelURL);
  await faceapi.nets.faceExpressionNet.loadFromUri(modelURL);

  startVideo();
}

video.addEventListener("play", () => {
  const canvas = faceapi.createCanvasFromMedia(video);
  document.body.append(canvas);
  const displaySize = { width: video.width, height: video.height };
  faceapi.matchDimensions(canvas, displaySize);

  setInterval(async () => {
    const detections = await faceapi.detectAllFaces(video, new faceapi.TinyFaceDetectorOptions());
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

    if (detections.length === 0) {
      msg.textContent = "areh bhadwaaa madhaarjhaat ! face hi nahi dikhaoge toh kese face shape bolunga😶";
      return;
    }

    funny.play();
    msg.textContent = "accha lode ! yehi chut jaisa muu ka shape janna chahtha hai?😎";

    setTimeout(() => {
      funny2.play();
      const shapeMsg = ["Oval", "Round", "Square", "Heart"][Math.floor(Math.random() * 4)];
      msg.textContent = `Face shape: ${shapeMsg}`;
      speechSynthesis.speak(new SpeechSynthesisUtterance(`Your face looks ${shapeMsg}`));
    }, 2500);
  }, 2000);
});

init();
