import { useEffect, useState } from 'react';
import '../styles/GithubContribution.css'

type ContributionDay = {
    date: string;
    count: number;
    level: number;
};

function GithubContribution() {
    const [contributions, setContributions] =
        useState<ContributionDay[]>([]);

    const totalContributions = contributions.reduce(
        (total, day) => total + day.count,
        0
    );

    useEffect(() => {
        fetch('https://github-contributions-api.jogruber.de/v4/dulsara-pieris?y=last')
            .then(response => response.json())
            .then(data => {
                setContributions(data.contributions)
            })
    }, [])
    return (
        <section className='gh'>
            <h2>github Activity</h2>
            <p>{`Total Contributions: ${totalContributions}`}</p>
            <div className="graph-container">
                <div className="contribution-graph">
                    {contributions.map(day => (
                        <div key=
                        {day.date}
                        className={`contributions level-${day.level}`}
                        title={`${day.count} contributions on ${day.date}`}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default GithubContribution