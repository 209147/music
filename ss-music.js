
(()=>{
    function init(){
        if(document.getElementById("ssMusic"))return;

        const songs=[
            ["Black Ice","Black%20Ice.mp3"],
            ["IN YOUR ORBIT","IN_YOUR_ORBIT.mp3"],
            ["ON REPEAT","ON%20REPEAT.mp3"]
        ];

        const base="https://209147.github.io/music/";
        let index=Math.floor(Math.random()*songs.length);
        let shuffle=true;

        const audio=new Audio();
        audio.volume=.35;
        audio.preload="auto";

        const style=document.createElement("style");

        style.textContent=`
        #ssMusic{
            position:fixed!important;
            left:38px;
            bottom:24px;
            z-index:1900;
            font-family:"Noto Serif TC",serif;
            color:#fff0d8;
        }

        #ssMusic button{
            border:0;
            outline:0;
            background:transparent;
            color:#fff0d8;
            padding:0;
            margin:0;
            box-shadow:none;
            cursor:pointer;
            font-size:17px;
        }

        #ssMusic #ssMusicToggle{
            width:54px;
            height:54px;
            border-radius:50%;
            border:1px solid #f0d9aa;
            background:#84b8cd66;
            backdrop-filter:blur(12px);
            box-shadow:inset 0 1px 8px #fff6,
            0 5px 18px #315e7633;
            font-size:27px;
            transition:.4s;
        }

        #ssMusic #ssMusicToggle:hover{
            background:#f1dfb799;
            box-shadow:0 0 20px #f0d9aa66;
        }

        #ssMusicPanel{
            display:none;
            width:245px;
            box-sizing:border-box;
            margin-bottom:12px;
            padding:14px;
            border:1px solid #e1ccaa;
            border-radius:15px;
            background:#315e76bd;
            backdrop-filter:blur(16px);
            box-shadow:0 5px 20px #315e7633;
            text-align:center;
        }

        #ssMusic.open #ssMusicPanel{
            display:block;
        }

        #ssMusicLabel{
            font-size:11px;
            letter-spacing:2px;
            color:#e1ccaa;
        }

        #ssMusicTitle{
            font-size:15px;
            margin:10px 0;
        }

        #ssMusicControls{
            display:flex;
            justify-content:center;
            align-items:center;
            gap:13px;
        }

        #ssMusic #ssPlay{
            width:36px;
            height:36px;
            background:#9ccbd840;
            border:1px solid #ead4aa;
            border-radius:50%;
        }

        #ssMusicControls button.active{
            color:#f5d49a;
            text-shadow:0 0 8px #ead4aa99;
        }

        #ssMusicProgress{
            appearance:none;
            -webkit-appearance:none;
            display:block;
            width:100%;
            height:4px;
            margin:15px 0 7px;
            background:#ffffff40;
            border-radius:10px;
        }

        #ssMusicProgress::-webkit-slider-thumb{
            appearance:none;
            -webkit-appearance:none;
            width:10px;
            height:10px;
            border-radius:50%;
            background:#e1ccaa;
        }

        #ssMusicProgress::-moz-range-thumb{
            width:10px;
            height:10px;
            border:0;
            border-radius:50%;
            background:#e1ccaa;
        }

        #ssMusicTime{
            display:flex;
            justify-content:space-between;
            font-size:11px;
            color:#e8edf0;
        }

        @media(max-width:1099px){
            #ssMusic{
                left:16px;
                bottom:calc(70px + env(safe-area-inset-bottom,0px));
            }

            #ssMusicPanel{
                max-width:calc(100vw - 32px);
            }
        }
        `;

        document.head.appendChild(style);

        const box=document.createElement("div");
        box.id="ssMusic";

        box.innerHTML=`
        <div id="ssMusicPanel">
            <div id="ssMusicLabel">✧ MUSIC PLAYER ✧</div>
            <div id="ssMusicTitle"></div>

            <div id="ssMusicControls">
                <button type="button" id="ssShuffle" class="active" title="隨機播放">⤨</button>
                <button type="button" id="ssPrev" title="上一首">◀◀</button>
                <button type="button" id="ssPlay" title="播放／暫停">▶</button>
                <button type="button" id="ssNext" title="下一首">▶▶</button>
                <button type="button" id="ssRepeat" title="單曲循環">↻</button>
            </div>

            <input id="ssMusicProgress" type="range"
                aria-label="播放進度"
                min="0" max="100" value="0">

            <div id="ssMusicTime">
                <span id="ssCurrent">0:00</span>
                <span id="ssDuration">0:00</span>
            </div>
        </div>

        <button type="button" id="ssMusicToggle" title="音樂播放器">♫</button>
        `;

        document.body.appendChild(box);

        const $=id=>document.getElementById(id);

        function play(){
            audio.play().catch(()=>{});
        }

        function load(i){
            index=i;
            audio.src=base+songs[i][1];
            $("ssMusicTitle").textContent=songs[i][0];
            $("ssMusicProgress").value=0;
            $("ssCurrent").textContent="0:00";
            $("ssDuration").textContent="0:00";
        }

        function next(){
            let i=(index+1)%songs.length;

            if(shuffle){
                do{
                    i=Math.floor(Math.random()*songs.length);
                }while(i===index);
            }

            load(i);
            play();
        }

        $("ssMusicToggle").onclick=()=>{
            box.classList.toggle("open");
        };

        $("ssPlay").onclick=()=>{
            audio.paused?play():audio.pause();
        };

        $("ssPrev").onclick=()=>{
            load((index+songs.length-1)%songs.length);
            play();
        };

        $("ssNext").onclick=next;

        $("ssShuffle").onclick=()=>{
            shuffle=!shuffle;
            $("ssShuffle").classList.toggle("active",shuffle);
        };

        $("ssRepeat").onclick=()=>{
            audio.loop=!audio.loop;
            $("ssRepeat").classList.toggle("active",audio.loop);
        };

        audio.onplay=()=>{
            $("ssPlay").textContent="❚❚";
        };

        audio.onpause=()=>{
            $("ssPlay").textContent="▶";
        };

        audio.onended=()=>{
            if(!audio.loop)next();
        };

        function time(t){
            if(!Number.isFinite(t))return "0:00";
            return Math.floor(t/60)+":"+
            String(Math.floor(t%60)).padStart(2,"0");
        }

        audio.ontimeupdate=()=>{
            $("ssCurrent").textContent=time(audio.currentTime);

            if(audio.duration){
                $("ssMusicProgress").value=
                audio.currentTime/audio.duration*100;
            }
        };

        audio.onloadedmetadata=()=>{
            $("ssDuration").textContent=time(audio.duration);
        };

        $("ssMusicProgress").oninput=e=>{
            if(audio.duration){
                audio.currentTime=e.target.value/100*audio.duration;
            }
        };

        document.addEventListener("play",e=>{
            if(e.target!==audio&&e.target.tagName==="AUDIO"){
                audio.pause();
            }
        },true);

        load(index);

        audio.play().catch(()=>{
            document.addEventListener("click",e=>{
                if(e.isTrusted&&!box.contains(e.target)&&audio.paused){
                    play();
                }
            },{once:true});
        });
    }

    if(document.readyState==="loading"){
        document.addEventListener("DOMContentLoaded",init,{once:true});
    }else{
        init();
    }
})();
