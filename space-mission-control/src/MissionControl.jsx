import React, { useState } from 'react';
import MissionCard from './MissionCard'; 
import MissionAction from './MissionAction'; 
import MissionFilter from './MissionFilter'; // Make sure file exists

const MissionControl = ({ missions: initialMissions }) => {
    // Store all mission data
    const [missions, setMissions] = useState(initialMissions);
    
    // Store current filter selection
    const [filter, setFilter] = useState('All');

    // Function to update the status of a mission
    const updateMissionStatus = (id, newStatus) => {
        setMissions(prevMissions =>
            prevMissions.map(mission =>
                mission.id === id ? {...mission, status: newStatus } : mission
            )
        );
    };

    // Filter missions based on current filter selection
    const filteredMissions = missions.filter(
        mission => filter === 'All' || mission.status === filter
    );

    return (
        <div className='mission-control'>
            <h1> Space Mission Control</h1>

            <MissionFilter current={filter} onChange={setFilter} />

            <div className='mission-list'>
                {filteredMissions.length > 0 ? ( 
                    filteredMissions.map(mission => (
                    <div key={mission.id} className='mission-wrapper'>
                        <MissionCard mission={mission} />
                        <MissionAction
                            status={mission.status}
                            onChangeStatus={newStatus => 
                                updateMissionStatus(mission.id, newStatus)
                            }
                        />
                    </div>
                    ))
                ) : (
                    <p>No missions match the selected filter</p>
                )}
            </div>
        </div>
    );
};

export default MissionControl;