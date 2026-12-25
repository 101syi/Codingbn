import { useState } from "react";
import { useEffect } from "react";

const TEAMBOOK_KEY = "pokedex-team";

function readSavedTeam() {
    try {
        const raw = localStorage.getItem(TEAMBOOK_KEY);
        if (!raw) return { teamIds: [], captainIds: null };
        const parsed = JSON.parse(raw);
        const teamIds = Array.isArray(parsed?.teamIds)
            ? parsed.teamIds.slice(0, 3)
            : [];
        const captainIds = teamIds.includes(parsed?.captainIds)
            ? parsed.captainIds
            : null;
        return { teamIds, captainIds };
    } catch {
        return { teamIds: [], captainIds: null };
    }}

export default function useTeam() {
    const [initialTeam] = useState(readSavedTeam);
    const [teamIds, setTeamIds] = useState(initialTeam.teamIds);
    const [captainIds, setCaptainIds] = useState(initialTeam.captainIds);
    const [teamMessage, setTeamMessage] = useState("");
    
    const [savedNote, setSavedNote] = useState( 
            () => localStorage.getItem(TEAMBOOK_KEY) ?? "");

    function toggleMember(id) {
        if (teamIds.length < 3){
            setTeamIds((current) =>
                current.includes(id)
                ? current.filter((memberId) => 
                    memberId !== id) : [...current, id]
            );
        }

        if (teamIds.length >= 3) {
            setTeamMessage("Team limit reached (3 members max). Remove one first.");
            return;
        }
    }  
    function toggleCaptain(id) {
        if (!teamIds.includes(id)) return;
        setCaptainIds((currentCaptain) => (currentCaptain === id ? null : id));
    }
    function clearTeam() {
        setTeamIds([]);
        setCaptainIds(null);
        setTeamMessage("");
    }

    useEffect(() => {
        try {
            localStorage.setItem(
                TEAMBOOK_KEY,
                JSON.stringify({ teamIds, captainIds })
            );
        } catch {
        }
    }, [teamIds, captainIds]);

    console.log("useteam teamid:", teamIds);
    console.log("useteam captainid:", captainIds);
    return { teamIds, toggleMember, clearTeam, teamMessage, toggleCaptain, captainIds };
}