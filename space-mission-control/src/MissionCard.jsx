import React from "react";

const MissionCard = ({ mission }) => {
    return (
        <div className="mission-card">
            <h2>{mission.name}</h2>
            <p>Status: {mission.status}</p>
            <p>Crew: {mission.crew.join(', ')}</p>
        </div>
    );
};

export default MissionCard;