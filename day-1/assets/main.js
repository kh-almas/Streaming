let localStream;
let remoteStream;
let peerConnection;

const servers = {
    iceServers: [
        {
            urls: [
                'stun:stun1.l.google.com:19302',
                'stun:stun2.l.google.com:19302'
            ]
        }
    ]
}

let init = async () => {
    localStream = await navigator.mediaDevices.getUserMedia(
        {
            video: true,
            audio: false
        }
    )
    document.getElementById('user-1').srcObject = localStream;

    createOffer();
}

let createOffer = async () => {
    peerConnection = new RTCPeerConnection(servers);

    remoteStream = new MediaStream();
    document.getElementById('user-2').srcObject = remoteStream;

     localStream.getTracks().forEach(track => {
        peerConnection.addTrack(track, localStream);
     })

    peerConnection.ontrack = (event) => {
         event.streams[0].getTracks().forEach(track => {
             remoteStream.addTrack(track); // remoteStream.addTrack();
         })
    }

    peerConnection.onicecandidate = async (event) => {
         if(event.candidate){
            console.log('New ICE candidate:', event.candidate);
            // Here you would typically send the candidate to the remote peer
            // For example, using WebSocket or any signaling server
         }
    }

    let offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);

    console.log('Offer created:', offer);
}

init();