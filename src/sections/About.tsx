import '../styles/About.css'
import BounceCards from  '../components/BounceCards'

import GithubContribution from '../components/GithubContribution';

const images = [
  'https://images.unsplash.com/photo-1724152312974-d4d48b8b36fd?w=480&h=480&fit=crop',
  'https://images.unsplash.com/photo-1762846818262-33c197852fa8?w=480&h=480&fit=crop',
  'https://images.unsplash.com/photo-1721407964262-f9864b562453?w=480&h=480&fit=crop',
  'https://images.unsplash.com/photo-1776394254711-4a0d7345269a?w=480&h=480&fit=crop',
  'https://images.unsplash.com/photo-1763440519433-5467759054fc?w=480&h=480&fit=crop'
];


export default function About() {
    return (
        <div className="page about">
            <h1>A little about me</h1>
            <div className="about-text">
                <p>I'm 15 and I have started coding at age of 11. I am specalised in <span>Web dev</span> </p>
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
                <i className="devicon-docker-plain colored" />
                <i className="devicon-archlinux-plain colored" />
                <i className="devicon-vite-original colored" />
                <i className="devicon-vscode-plain colored" />
                <i className="devicon-typescript-plain"></i>
            </div>



            <BounceCards
            className='images-about'
            images={images}
            containerWidth={500}
            containerHeight={320}
            cardSize={165}
            spread={121}
            rotation={17}
            arc={0}
            pushDistance={45}
            hoverScale={1.09}
            bounciness={0.2}
            animationDelay={0}
            animationStagger={0.21}
            borderWidth={2}
            borderColor="#ffffff"
            radius={25}
            shadow
            enableHover
            />
            <GithubContribution />
        </div>
    )
}