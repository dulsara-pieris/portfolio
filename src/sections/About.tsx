import '../styles/About.css'
import BounceCards from  '../components/BounceCards'

import GithubContribution from '../components/GithubContribution';
import image1 from '../assets/images/nexus-25.jpg'
import image2 from '../assets/images/LGDC.jpg'
import image3 from '../assets/images/battle.jpg'
import image4 from '../assets/images/sync-25.jpg'
import image5 from '../assets/images/scouts.jpeg'

export default function About() {
    return (
        <div className="page about">
            <h1>A little about me</h1>
            <div className="about-text">
                <p>I'm 15 and I have started coding at age of 11.  I am specalised in <span>Web dev</span> </p>
                <p>Beyond Web dev, I do Game dev, Robotics also I am curious about computer networks and DevOps</p>
            </div>
            <div className="skills">
                <i className="devicon-javascript-plain colored" />
                <i className="devicon-html5-plain-wordmark colored" />
                <i className="devicon-css3-plain-wordmark colored" />
                <i className="devicon-nodejs-plain-wordmark colored" />
                <i className="devicon-git-plain-wordmark colored"></i>
                <i className="devicon-linux-plain"></i>
                <i className="devicon-github-original" />
                <i className="devicon-godot-plain-wordmark"></i>
                {/* <i className="devicon-docker-plain colored" /> */}
                <i className="devicon-archlinux-plain colored" />
                <i className="devicon-vite-original colored" />
                <i className="devicon-vscode-plain colored" />
                <i className="devicon-typescript-plain"></i>
            </div>

            <div className="image-con-about">
                <BounceCards
                className='images-about'
                images={[image1, image2, image3, image4, image5]}
                containerWidth={600}
                containerHeight={320}
                cardSize={165}
                spread={141}
                rotation={17}
                arc={0}
                pushDistance={45}
                hoverScale={1.09}
                bounciness={0.2}
                animationDelay={0}
                animationStagger={0.21}
                borderWidth={1}
                borderColor="#1E1E2E"
                radius={25}
                shadow
                enableHover
                />
            </div>

            <GithubContribution />
        </div>
    )
}