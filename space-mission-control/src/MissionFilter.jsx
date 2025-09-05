import React from "react";

const MissionFilter = ({ current, onChange}) => {
    const statuses = ['All', 'Planned', 'Active', 'Completed'];

    return (
        <div className="mission-filter">
            <span>Filter: </span>
            {statuses.map((status) => (
                <button
                    key={status}
                    onClick={() => onChange(status)}
                    className={current === status ? 'active' : ''}
                >
                    {status}
                </button>
            ))}
        </div>
    );
};

export default MissionFilter;