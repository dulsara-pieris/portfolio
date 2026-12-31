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

    useEffect(() => {
        fetch('https://github-contributions-api.jogruber.de/v4/dulsara-pieris?y=last')
            .then(response => response.json())
            .then(data => {
                setContributions(data.contributions)
            })
    }, [])
    return (
        <section>
            <h2>Github Activity</h2>
            <div className="contribution-graph">
                {contributions.map(day => (
                    <div key=
                    {day.date}
                    className={`contributions level-${day.level}`}
                    title={`${day.count} contributions on ${day.date}`}
                    ></div>
                ))}
            </div>
        </section>
    )
}

export default GithubContribution