import React from "react";

const MissionAction = ({ status, onChangeStatus }) => {
    return (
        <div className="mission-actions">
            {status === 'Planned' && (
                <button onClick={() => onChangeStatus('Active')}>
                    Launch
                </button>
            )}
            {status === 'Active' && (
                <button onClick={() => onChangeStatus('Completed')}>
                    Complete
                </button>
            )}
            {status === 'Completed' && (
                <span>Mission Completed</span>
            )}
        </div>
    );
};

export default MissionAction;
