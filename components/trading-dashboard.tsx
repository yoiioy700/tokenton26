"use client";

import { useState } from "react";

export function TradingDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div style={{
      background: '#0a0a0a',
      minHeight: '100vh',
      color: 'white',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Purple Glow Orbs */}
      <div style={{
        position: 'fixed',
        top: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '800px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, rgba(139, 92, 246, 0.2) 30%, transparent 70%)',
        filter: 'blur(100px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 48px',
        zIndex: 100,
        background: 'transparent'
      }}>
        <div style={{
          fontSize: '22px',
          fontWeight: 700,
          letterSpacing: '-0.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span>🔮</span>
          <span>DeAura</span>
        </div>
        <div style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center'
        }}>
          <a href="#" style={{color: '#a1a1aa', fontSize: '14px', textDecoration: 'none'}}>Dashboard</a>
          <a href="#" style={{color: '#a1a1aa', fontSize: '14px', textDecoration: 'none'}}>Proposals</a>
          <a href="#" style={{color: '#a1a1aa', fontSize: '14px', textDecoration: 'none'}}>History</a>
          <button style={{
            background: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            padding: '10px 20px',
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>Connect</button>
        </div>
      </nav>

      {/* HERO - Centered */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '140px 24px 60px',
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* Badge */}
        <div style={{
          background: 'rgba(124, 58, 237, 0.15)',
          border: '1px solid rgba(124, 58, 237, 0.3)',
          borderRadius: '50px',
          padding: '8px 16px',
          fontSize: '12px',
          fontWeight: 500,
          color: '#a78bfa',
          marginBottom: '24px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span style={{width: '6px', height: '6px', borderRadius: '50%', background: '#7c3aed'}} />
          New: AI Trading Agent Live
        </div>

        {/* Main Heading */}
        <h1 style={{
          fontSize: '64px',
          fontWeight: 700,
          lineHeight: '1.1',
          letterSpacing: '-2px',
          marginBottom: '20px',
          background: 'linear-gradient(180deg, #ffffff 0%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Trade Smarter with AI<br/>on Solana
        </h1>

        {/* Subtext */}
        <p style={{
          fontSize: '18px',
          color: '#a1a1aa',
          lineHeight: '1.6',
          maxWidth: '500px',
          marginBottom: '40px'
        }}>
          Let our AI agent analyze markets 24/7, generate proposals, 
          and execute trades — all automatically while you sleep.
        </p>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button style={{
            background: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            padding: '14px 28px',
            fontSize: '15px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>Start Trading →</button>
          <button style={{
            background: 'transparent',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '10px',
            padding: '14px 28px',
            fontSize: '15px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>View Demo</button>
        </div>
      </section>

      {/* Trust Badges */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        padding: '40px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
        <p style={{fontSize: '12px', color: '#52525b', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '24px'}}>Powered by</p>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '48px',
          flexWrap: 'wrap',
          opacity: 0.5
        }}>
          <span style={{fontSize: '18px', fontWeight: 600, color: '#71717a'}}>⚡ Solana</span>
          <span style={{fontSize: '18px', fontWeight: 600, color: '#71717a'}}>🔷 Jupiter</span>
          <span style={{fontSize: '18px', fontWeight: 600, color: '#71717a'}}>🤖 Groq</span>
          <span style={{fontSize: '18px', fontWeight: 600, color: '#71717a'}}>🔮 Helius</span>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 24px'
      }}>
        {/* Tabs */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '48px',
          padding: '6px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: '12px',
          maxWidth: 'fit-content',
          margin: '0 auto 48px'
        }}>
          <button onClick={() => setActiveTab('overview')} style={activeTab === 'overview' ? {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'rgba(124, 58, 237, 0.2)',
            color: '#a78bfa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          } : {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'transparent',
            color: '#a1a1aa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>Overview</button>
          <button onClick={() => setActiveTab('proposals')} style={activeTab === 'proposals' ? {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'rgba(124, 58, 237, 0.2)',
            color: '#a78bfa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          } : {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'transparent',
            color: '#a1a1aa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>Proposals</button>
          <button onClick={() => setActiveTab('activity')} style={activeTab === 'activity' ? {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'rgba(124, 58, 237, 0.2)',
            color: '#a78bfa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          } : {
            padding: '12px 24px',
            borderRadius: '10px',
            border: 'none',
            background: 'transparent',
            color: '#a1a1aa',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>Activity</button>
        </div>

        {activeTab === 'overview' && (
          <>
            <div style={{textAlign: 'center', marginBottom: '48px'}}>
              <h2 style={{fontSize: '36px', fontWeight: 700, marginBottom: '12px'}}>Your Portfolio</h2>
              <p style={{fontSize: '16px', color: '#a1a1aa'}}>Live snapshot of your trading account</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '24px'
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '32px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.2))',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  marginBottom: '20px'
                }}>💰</div>
                <div style={{fontSize: '14px', color: '#a1a1aa'}}>Total Balance</div>
                <div style={{fontSize: '40px', fontWeight: 700, marginBottom: '4px'}}>$2,450.50</div>
                <div style={{fontSize: '14px', color: '#10b981', marginTop: '8px'}}>↗ +$299.42 (12.4%)</div>
              </div>

              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '32px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.2))',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  marginBottom: '20px'
                }}>🤖</div>
                <div style={{fontSize: '20px', fontWeight: 600, marginBottom: '8px'}}>AI Agent Status</div>
                <div style={{fontSize: '14px', color: '#a1a1aa', lineHeight: '1.5'}}>Active · Monitoring 12 markets<br/>Last analysis: 2 min ago</div>
              </div>
            </div>

            <div style={{marginTop: '48px', textAlign: 'center', marginBottom: '48px'}}>
              <h2 style={{fontSize: '36px', fontWeight: 700, marginBottom: '12px'}}>Assets</h2>
              <p style={{fontSize: '16px', color: '#a1a1aa'}}>Your current token positions</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '24px'
            }}>
              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '32px'
              }}>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px'}}>
                  <div style={{fontSize: '40px'}}>◎</div>
                  <div>
                    <div style={{fontSize: '18px', fontWeight: 600}}>Solana</div>
                    <div style={{fontSize: '14px', color: '#a1a1aa'}}>8.502 SOL</div>
                  </div>
                </div>
                <div style={{fontSize: '40px', fontWeight: 700, marginBottom: '4px'}}>$949.62</div>
                <div style={{fontSize: '14px', color: '#10b981', marginTop: '8px'}}>+8.2%</div>
              </div>

              <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '32px'
              }}>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px'}}>
                  <div style={{fontSize: '40px'}}>💵</div>
                  <div>
                    <div style={{fontSize: '18px', fontWeight: 600}}>USDC</div>
                    <div style={{fontSize: '14px', color: '#a1a1aa'}}>1,500.88 USDC</div>
                  </div>
                </div>
                <div style={{fontSize: '40px', fontWeight: 700, marginBottom: '4px'}}>$1,500.88</div>
                <div style={{fontSize: '14px', color: '#71717a', marginTop: '8px'}}>+0.01%</div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'proposals' && (
          <>
            <div style={{textAlign: 'center', marginBottom: '48px'}}>
              <h2 style={{fontSize: '36px', fontWeight: 700, marginBottom: '12px'}}>Pending Proposals</h2>
              <p style={{fontSize: '16px', color: '#a1a1aa'}}>AI-generated trade opportunities awaiting approval</p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '28px',
              marginBottom: '16px'
            }}>
              <div style={{display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', alignItems: 'center'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                  <div style={{fontSize: '32px'}}>💵 → ◎</div>
                  <div>
                    <div style={{fontWeight: 600}}>USDC → SOL</div>
                    <div style={{fontSize: '14px', color: '#a1a1aa', marginTop: '4px'}}>Expected: 4.47 SOL · Confidence: 85%</div>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                  <div style={{textAlign: 'right', marginRight: '16px'}}>
                    <div style={{fontSize: '12px', color: '#a1a1aa'}}>Amount</div>
                    <div style={{fontWeight: 600}}>$500</div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: '#f87171',
                    border: '1px solid rgba(248, 113, 113, 0.3)',
                    borderRadius: '10px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}>✕ Decline</button>
                  <button style={{
                    background: 'linear-gradient(135deg, #10b981, #34d399)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}>✓ Approve</button>
                </div>
              </div>
              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: 'rgba(124, 58, 237, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(124, 58, 237, 0.1)'
              }}>
                <p style={{fontSize: '14px', color: '#a1a1aa'}}>
                  <span style={{color: '#a78bfa', fontWeight: 500}}>AI Analysis:</span> Strong bullish momentum detected. SOL breaking resistance at $110.
                </p>
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '28px',
              marginBottom: '16px'
            }}>
              <div style={{display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', alignItems: 'center'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                  <div style={{fontSize: '32px'}}>💵 → 🐕</div>
                  <div>
                    <div style={{fontWeight: 600}}>USDC → BONK</div>
                    <div style={{fontSize: '14px', color: '#a1a1aa', marginTop: '4px'}}>Expected: 2.5M BONK · Confidence: 72%</div>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                  <div style={{textAlign: 'right', marginRight: '16px'}}>
                    <div style={{fontSize: '12px', color: '#a1a1aa'}}>Amount</div>
                    <div style={{fontWeight: 600}}>$200</div>
                  </div>
                  <button style={{
                    background: 'transparent',
                    color: '#f87171',
                    border: '1px solid rgba(248, 113, 113, 0.3)',
                    borderRadius: '10px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}>✕ Decline</button>
                  <button style={{
                    background: 'linear-gradient(135deg, #10b981, #34d399)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '10px 20px',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}>✓ Approve</button>
                </div>
              </div>
              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: 'rgba(124, 58, 237, 0.05)',
                borderRadius: '12px',
                border: '1px solid rgba(124, 58, 237, 0.1)'
              }}>
                <p style={{fontSize: '14px', color: '#a1a1aa'}}>
                  <span style={{color: '#a78bfa', fontWeight: 500}}>AI Analysis:</span> Social sentiment positive. Breaking resistance level.
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'activity' && (
          <>
            <div style={{textAlign: 'center', marginBottom: '48px'}}>
              <h2 style={{fontSize: '36px', fontWeight: 700, marginBottom: '12px'}}>Activity History</h2>
              <p style={{fontSize: '16px', color: '#a1a1aa'}}>Recent trades and AI analysis events</p>
            </div>

            {[
              { icon: '📈', title: 'Bought SOL', subtitle: '+8.47 SOL', value: '+$445.50', positive: true, time: '1h ago' },
              { icon: '🤖', title: 'AI Analysis', subtitle: 'Bullish signal', value: '85% confidence', positive: null, time: '2h ago' },
              { icon: '📉', title: 'Sold BONK', subtitle: '-2.3M BONK', value: '-$200.00', positive: false, time: '3h ago' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding: '28px',
                marginBottom: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                    <div style={{fontSize: '28px', opacity: 0.8}}>{item.icon}</div>
                    <div>
                      <div style={{fontWeight: 600}}>{item.title}</div>
                      <div style={{fontSize: '14px', color: '#a1a1aa', marginTop: '2px'}}>{item.subtitle}</div>
                    </div>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <div style={{
                      fontWeight: 600,
                      color: item.positive ? '#10b981' : item.positive === false ? '#f87171' : '#a78bfa'
                    }}>{item.value}</div>
                    <div style={{fontSize: '13px', color: '#52525b', marginTop: '2px'}}>{item.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </section>

      {/* SECTION 5: Features Grid */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '100px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '64px'}}>
          <h2 style={{fontSize: '42px', fontWeight: 700, marginBottom: '16px'}}>
            <span style={{background: 'linear-gradient(135deg, #a78bfa, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
              AI-Powered Features
            </span>
          </h2>
          <p style={{fontSize: '18px', color: '#a1a1aa', maxWidth: '600px', margin: '0 auto'}}>
            Everything you need to trade smarter, not harder
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {[
            { icon: '🧠', title: 'Market Analysis', desc: 'Groq-powered AI analyzes market trends 24/7', color: '#7c3aed' },
            { icon: '⚡', title: 'Auto Proposals', desc: 'Smart trade suggestions with confidence scores', color: '#10b981' },
            { icon: '🔄', title: 'Instant Swaps', desc: 'Jupiter integration for best price execution', color: '#3b82f6' },
            { icon: '📊', title: 'Real-time Data', desc: 'Helius RPC for live portfolio tracking', color: '#f59e0b' },
            { icon: '🤖', title: 'Automation', desc: 'Cron jobs for continuous market monitoring', color: '#ec4899' },
            { icon: '🔒', title: 'Secure', desc: 'Self-custody with wallet connect integration', color: '#06b6d4' }
          ].map((feature, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '20px',
              padding: '32px',
              transition: 'transform 0.3s, border-color 0.3s',
              cursor: 'pointer'
            }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = feature.color + '40'; }}
               onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                border: `1px solid ${feature.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                marginBottom: '20px'
              }}>{feature.icon}</div>
              <h3 style={{fontSize: '20px', fontWeight: 600, marginBottom: '12px'}}>{feature.title}</h3>
              <p style={{fontSize: '15px', color: '#a1a1aa', lineHeight: 1.6}}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: How It Works */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '100px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'linear-gradient(180deg, transparent, rgba(124, 58, 237, 0.05), transparent)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '64px'}}>
          <h2 style={{fontSize: '42px', fontWeight: 700, marginBottom: '16px'}}>How It Works</h2>
          <p style={{fontSize: '18px', color: '#a1a1aa'}}>From wallet to execution in 3 simple steps</p>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '32px',
          flexWrap: 'wrap'
        }}>
          {[
            { step: '01', title: 'Connect Wallet', desc: 'Link your Phantom or Solflare wallet securely. No custody - you remain in control.', icon: '👛' },
            { step: '02', title: 'AI Analyzes', desc: 'Our AI monitors markets 24/7 and generates proposals with confidence scores.', icon: '🤖' },
            { step: '03', title: 'Approve & Execute', desc: 'Review proposals and approve. Jupiter executes swaps at best rates.', icon: '✨' }
          ].map((item, i) => (
            <div key={i} style={{flex: '1', minWidth: '300px', textAlign: 'center', position: 'relative'}}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(168, 85, 247, 0.1))',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                margin: '0 auto 24px',
                position: 'relative'
              }}>
                {item.icon}
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '-10px',
                  background: '#7c3aed',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700
                }}>{item.step}</div>
              </div>
              <h3 style={{fontSize: '22px', fontWeight: 600, marginBottom: '12px'}}>{item.title}</h3>
              <p style={{fontSize: '15px', color: '#a1a1aa', lineHeight: 1.6}}>{item.desc}</p>
              {i < 2 && (
                <div style={{
                  position: 'absolute',
                  top: '40px',
                  right: '-20%',
                  width: '40%',
                  height: '2px',
                  background: 'linear-gradient(90deg, rgba(124, 58, 237, 0.5), transparent)'
                }} className="hidden lg:block" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: Live Stats */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        padding: '80px 24px',
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(168, 85, 247, 0.05))',
        borderTop: '1px solid rgba(124, 58, 237, 0.2)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.2)'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
          gap: '48px'
        }}>
          {[
            { value: '$2.4M+', label: 'Trading Volume', trend: '+12%' },
            { value: '12,847', label: 'AI Proposals', trend: '+89%' },
            { value: '99.9%', label: 'Uptime', trend: 'Reliable' },
            { value: '2,450+', label: 'Active Users', trend: '+156%' }
          ].map((stat, i) => (
            <div key={i} style={{textAlign: 'center'}}>
              <div style={{
                fontSize: '48px',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #fff, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '8px'
              }}>{stat.value}</div>
              <div style={{fontSize: '14px', color: '#a1a1aa', marginBottom: '4px'}}>{stat.label}</div>
              <div style={{fontSize: '13px', color: '#10b981'}}>{stat.trend}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: Roadmap */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '100px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '64px'}}>
          <h2 style={{fontSize: '42px', fontWeight: 700, marginBottom: '16px'}}>Development Roadmap</h2>
          <p style={{fontSize: '18px', color: '#a1a1aa'}}>Our journey to autonomous trading</p>
        </div>

        <div style={{position: 'relative'}}>
          {[
            { phase: 'Phase 1', status: 'complete', title: 'MVP Launch', desc: 'Basic AI analysis, Jupiter swaps, portfolio tracking', time: 'Feb 2026' },
            { phase: 'Phase 2', status: 'active', title: 'Smart Execution', desc: 'Auto-approval for high-confidence trades, stop-losses', time: 'Apr 2026' },
            { phase: 'Phase 3', status: 'upcoming', title: 'Multi-Chain', desc: 'Ethereum & Base integration, cross-chain arbitrage', time: 'Q2 2026' },
            { phase: 'Phase 4', status: 'upcoming', title: 'Full Autonomy', desc: 'Self-learning AI, complex strategies, yield farming', time: 'Q3 2026' }
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              gap: '24px',
              marginBottom: '32px',
              opacity: item.status === 'upcoming' ? 0.5 : 1
            }}>
              <div style={{
                width: '120px',
                flexShrink: 0,
                textAlign: 'right',
                paddingTop: '8px'
              }}>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: item.status === 'complete' ? '#10b981' : item.status === 'active' ? '#a78bfa' : '#52525b'
                }}>{item.time}</div>
              </div>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: item.status === 'complete' ? '#10b981' : item.status === 'active' ? '#7c3aed' : 'transparent',
                border: `2px solid ${item.status === 'complete' ? '#10b981' : item.status === 'active' ? '#7c3aed' : '#52525b'}`,
                flexShrink: 0,
                position: 'relative'
              }}>
                {item.status === 'complete' && <span style={{color: 'white', fontSize: '14px', position: 'absolute', top: '2px', left: '5px'}}>✓</span>}
                {item.status === 'active' && <div style={{
                  width: '8px',
                  height: '8px',
                  background: '#a78bfa',
                  borderRadius: '50%',
                  position: 'absolute',
                  top: '6px',
                  left: '6px'
                }} />}
              </div>
              <div style={{flex: 1}}>
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding: '24px',
                  borderLeft: `3px solid ${item.status === 'complete' ? '#10b981' : item.status === 'active' ? '#7c3aed' : '#52525b'}`
                }}>
                  <div style={{fontSize: '12px', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px'}}>{item.phase}</div>
                  <h3 style={{fontSize: '20px', fontWeight: 600, marginBottom: '8px'}}>{item.title}</h3>
                  <p style={{fontSize: '14px', color: '#a1a1aa'}}>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 9: FAQ */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '800px',
        margin: '0 auto',
        padding: '100px 24px',
        borderTop: '1px solid rgba(255,255,255,0.05)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '64px'}}>
          <h2 style={{fontSize: '42px', fontWeight: 700, marginBottom: '16px'}}>FAQ</h2>
          <p style={{fontSize: '18px', color: '#a1a1aa'}}>Questions? We have answers.</p>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
          {[
            { q: 'How does the AI make trade decisions?', a: 'Our AI analyzes market data using Groq Llama 3.3 70B, considering price trends, volume, social sentiment, and technical indicators. Each proposal includes a confidence score (70%+ recommended).' },
            { q: 'Is my wallet safe?', a: 'Absolutely. DeAura uses self-custody wallets. We never store your private keys. All trades require your explicit approval via wallet signature.' },
            { q: 'What tokens are supported?', a: 'Currently SOL, USDC, BONK, and Jupiter-supported tokens. We are adding new tokens weekly based on community requests.' },
            { q: 'Are there any fees?', a: 'DeAura is free to use. You only pay standard Solana network fees and Jupiter swap fees (typically 0.1-0.2%).' },
            { q: 'Can I run this 24/7?', a: 'Yes! Our cron heartbeat runs every 15 minutes. Once set up, the AI monitors markets and generates proposals around the clock.' }
          ].map((faq, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '24px',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
               onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
              <div style={{fontSize: '18px', fontWeight: 600, marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px'}}>
                <span style={{color: '#a78bfa'}}>Q:</span>
                {faq.q}
              </div>
              <div style={{fontSize: '15px', color: '#a1a1aa', lineHeight: 1.6, paddingLeft: '28px'}}>
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: CTA */}
      <section style={{
        position: 'relative',
        zIndex: 1,
        padding: '100px 24px',
        textAlign: 'center',
        background: 'linear-gradient(180deg, transparent, rgba(124, 58, 237, 0.1), rgba(124, 58, 237, 0.05))',
        borderTop: '1px solid rgba(124, 58, 237, 0.2)'
      }}>
        <h2 style={{
          fontSize: '48px',
          fontWeight: 700,
          marginBottom: '20px',
          background: 'linear-gradient(180deg, #ffffff 0%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>Ready to Trade Smarter?</h2>
        <p style={{fontSize: '18px', color: '#a1a1aa', marginBottom: '40px', maxWidth: '500px', margin: '0 auto 40px'}}>
          Join 2,450+ traders using AI-powered market analysis and automated execution.
        </p>
        <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap'}}>
          <button style={{
            background: '#7c3aed',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            padding: '16px 32px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 0 40px rgba(124, 58, 237, 0.3)'
          }}>Connect Wallet →</button>
          <button style={{
            background: 'transparent',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '12px',
            padding: '16px 32px',
            fontSize: '16px',
            fontWeight: 500,
            cursor: 'pointer'
          }}>View Demo</button>
        </div>
      </section>

      {/* SECTION 11: Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 1,
        padding: '60px 24px 40px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(0,0,0,0.5)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '48px'
        }}>
          <div>
            <div style={{fontSize: '20px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px'}}>
              <span>🔮</span>
              <span>DeAura</span>
            </div>
            <p style={{fontSize: '14px', color: '#a1a1aa', lineHeight: 1.6}}>
              AI-powered trading agent for Solana. Built with Groq, Jupiter, and Helius.
            </p>
          </div>

          <div>
            <h4 style={{fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: '#fff'}}>Product</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Dashboard</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Proposals</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>History</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Settings</a>
            </div>
          </div>

          <div>
            <h4 style={{fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: '#fff'}}>Resources</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Documentation</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>API Reference</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>GitHub</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Roadmap</a>
            </div>
          </div>

          <div>
            <h4 style={{fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: '#fff'}}>Community</h4>
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Twitter/X</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Discord</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Moltx</a>
              <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Telegram</a>
            </div>
          </div>
        </div>

        <div style={{
          maxWidth: '1200px',
          margin: '48px auto 0',
          paddingTop: '32px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{fontSize: '14px', color: '#52525b'}}>
            © 2026 DeAura. Built for TokenTon26.
          </div>
          <div style={{display: 'flex', gap: '24px'}}>
            <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Privacy</a>
            <a href="#" style={{fontSize: '14px', color: '#a1a1aa', textDecoration: 'none'}}>Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
