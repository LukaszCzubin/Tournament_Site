import { useState } from "react";
import { 
  ChevronRight, 
  ArrowLeft
} from "lucide-react";


const PARTICIPANTS = [
  { name: "Kamil b", status: "Joined game", avatar: "K", color: "#f87171" },
  { name: "Luczi", status: "Joined game", avatar: "L", color: "#60a5fa" },
  { name: "cwel", status: "Joined game", avatar: "C", color: "#34d399" },
  { name: "epstein", status: "Joined game", avatar: "E", color: "#fbbf24" },
  { name: "trump", status: "Joined game", avatar: "T", color: "#a78bfa" },
  { name: "hubert C", status: "Joined game", avatar: "H", color: "#f472b6" },
  { name: "tymek ", status: "Joined game", avatar: "T", color: "#2dd4bf" },
  { name: "artur", status: "Joined game", avatar: "A", color: "#fb7185" },
];


const TOURNAMENT_RULES = [
  "Strict Single Elimination format. Lost matches result in immediate disqualification.",
  "Quarterfinals & Semifinals: Best-of-Three (Bo3) matches.",
  "Grand Finals: Best-of-Five (Bo5) showmatch with veto selection.",
  "All participants must join the official Discord server for match coordination.",
  "Check-in opens 30 minutes before the scheduled start time. Late check-ins are disqualified.",
  "Intentional glitch abuse or unsportsmanlike behavior will result in a permanent ban."
];

export default function TournamentDetails({ tournament, onBack }) {
  const [activeTab, setActiveTab] = useState("bracket"); 
  const [selectedPlayer, setSelectedPlayer] = useState("Shrimpy");

  return (
    <div className="td-layout">
   
      <main className="td-main">
        <div className="td-title-bar">
          <button className="td-back-btn" onClick={onBack}>
            <ArrowLeft size={16} /> Back to Tournaments
          </button>
          <h1 className="td-title">Tournament Detalis</h1>
        </div>

        <div className="td-grid">

          <div className="td-col-left">
     
            <div className="td-card td-desc-card">
              <p className="td-desc-text">
                Official season tournament organized by the Esports Poland League. Prepare your decks and join the battle 
                against the top players in Warsaw and Krakow regions. Standard single elimination rules apply.
              </p>

              <div className="td-metrics-title">PAGE STRUCTURE</div>
              
              <div className="td-metrics-list">
                <div className="td-metric-row">
                  <span className="td-metric-label">Slots number</span>
                  <span className="td-metric-value">128/128</span>
                </div>
                <div className="td-metric-row">
                  <span className="td-metric-label">Prize pool</span>
                  <span className="td-metric-value">{tournament?.prize || "$20 000"}</span>
                </div>
                <div className="td-metric-row">
                  <span className="td-metric-label">Running since</span>
                  <span className="td-metric-value">{tournament?.date || "13/07/26"}</span>
                </div>
              </div>
            </div>


            <div className="td-card td-part-card">
              <div className="td-part-header">
                <span className="td-part-title">PARTICIPANTS</span>
                <button className="td-part-all-btn">Show All</button>
              </div>

              <div className="td-part-list">
                {PARTICIPANTS.slice(0, 6).map((player) => (
                  <div 
                    key={player.name} 
                    className={`td-part-row ${selectedPlayer === player.name ? "active" : ""}`}
                    onClick={() => setSelectedPlayer(player.name)}
                  >
                    <div className="td-player-avatar-wrap">
                      <span 
                        className="td-player-avatar" 
                        style={{ background: `linear-gradient(135deg, ${player.color}dd, ${player.color})` }}
                      >
                        {player.avatar}
                      </span>
                    </div>
                    <div className="td-player-info">
                      <div className="td-player-name">{player.name}</div>
                      <div className="td-player-status">{player.status}</div>
                    </div>
                    <ChevronRight size={14} className="td-player-chevron" />
                  </div>
                ))}
              </div>
            </div>
          </div>


          <div className="td-col-right">
            <div className="td-card td-tab-card">
      
              <div className="td-tabs-header">
                <button
                  className={`td-tab-btn ${activeTab === "bracket" ? "active" : ""}`}
                  onClick={() => setActiveTab("bracket")}
                >
                  BRACKET VIEW
                </button>
                <button
                  className={`td-tab-btn ${activeTab === "rules" ? "active" : ""}`}
                  onClick={() => setActiveTab("rules")}
                >
                  RULES & REGULATIONS
                </button>
              </div>


              {activeTab === "bracket" && (
                <div className="td-bracket-container">
                  <div className="td-bracket-scroll">
                    <div className="td-bracket">
                      
                    
                      <div className="td-bracket-col col-1">
                        <div className="td-bracket-col-title">Quarterfinals</div>
                        <div className="td-bracket-pairs">
                          
                          <div className="td-bracket-pair">
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Shrimpy</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node">
                              <span className="td-node-team">Katarina</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                          <div className="td-bracket-pair">
                            <div className="td-bracket-node">
                              <span className="td-node-team">Gohan</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Alucard</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                          <div className="td-bracket-pair">
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Sora</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node">
                              <span className="td-node-team">Dante</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                          <div className="td-bracket-pair">
                            <div className="td-bracket-node">
                              <span className="td-node-team">Cloud</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Sephiroth</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                        </div>
                      </div>

          
                      <div className="td-bracket-col col-2">
                        <div className="td-bracket-col-title">Semifinals</div>
                        <div className="td-bracket-pairs">
                          
                          <div className="td-bracket-pair">
                            <div className="td-bracket-node">
                              <span className="td-node-team">Shrimpy</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Alucard</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                          <div className="td-bracket-pair">
                            <div className="td-bracket-node">
                              <span className="td-node-team">Sora</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Sephiroth</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                        </div>
                      </div>

                     
                      <div className="td-bracket-col col-3">
                        <div className="td-bracket-col-title">Grand Finals</div>
                        <div className="td-bracket-pairs">
                          
                          <div className="td-bracket-pair">
                            <div className="td-bracket-node active">
                              <span className="td-node-team">Alucard</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                            <div className="td-bracket-node">
                              <span className="td-node-team">Sephiroth</span>
                              <span className="td-node-meta">Stats view</span>
                            </div>
                          </div>

                        </div>
                      </div>

               
                      <div className="td-bracket-col col-4 td-champion-col">
                        <div className="td-bracket-col-title">Champion</div>
                        <div className="td-bracket-node champion">
                          <span className="td-node-team">Alucard</span>
                          <span className="td-node-meta">Winner 15</span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

             
              {activeTab === "rules" && (
                <div className="td-rules-container">
                  <h3 className="td-rules-header">Tournament Rules</h3>
                  <ul className="td-rules-list">
                    {TOURNAMENT_RULES.map((rule, idx) => (
                      <li key={idx} className="td-rule-item">
                        <span className="td-rule-num">{idx + 1}</span>
                        <p className="td-rule-text">{rule}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

