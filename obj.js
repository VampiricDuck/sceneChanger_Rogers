const image = document.getElementById("image");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const buttonsDiv = document.getElementById("buttons");
let audio = new Audio(); // Vinella JS constructor for new HTMLAudioElement

class Scene {
    constructor(imagePath, text1, text2) {
        this.imagePath = imagePath;
        this.text1 = text1;
        this.text2 = text2;
        this.children = [];
    }

    // add child none to the scene
    setChildren(children) {
        this.children = children;
    }

    // clear all buttons on the scene, and adds one button for each child
    loadChildrenButtons() {
        buttonsDiv.innerHTML = "";
        for (let i = 0; i < this.children.length; i++) {
            let newButton = document.createElement("button");
            newButton.innerText = "Option " + (i + 1);

            //call exit scene First
            newButton.addEventListener("click", () => this.exitScene())

            //because of annoying js weirdness, you cant simply pass this childen[i] .render scene
            // need to use arrow function here so the renference to "this" is not lost.

            newButton.addEventListener("click", () => this.children[i].renderScene())

            buttonsDiv.appendChild(newButton);
        }
    }

    // render this scene to the screen
    renderScene() {
        image.src = this.imagePath;
        text1.innerText = this.text1;
        text2.innerText = this.text2;
        
        this.loadChildrenButtons();
    }
    // called once when a new button is clicked.
    exitScene() {
    audio.pause();
    }
    
}

class MusicScene extends Scene {
    constructor(imagePath, text1, text2, audioPath) {
        super(imagePath, text1, text2);
        this.audioPath = audioPath;
    }
    renderScene() {
        super.renderScene();
        audio.src = this.audioPath;
        audio.play();
    }

    
}


let rootScene = new Scene("./image1.webp", "Test test Test", "hello World");
let choiceA = new MusicScene("./image2.jpg", "testA", "TestA Again", "./Dreamy_20Flashback.mp3");
let choiceB = new MusicScene("./image3.jpg", "testB", "TestB Again", "./Investigations.mp3");

// add child none
rootScene.setChildren([choiceA, choiceB]);
choiceA.setChildren([rootScene, choiceB]);
choiceB.setChildren([choiceA, choiceB]);

rootScene.renderScene();
