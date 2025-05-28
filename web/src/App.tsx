import React from 'react';
import { Inventory } from './components/Inventory';
import { PlayerInventory } from './components/PlayerInventory';
import { SecondaryInventory } from './components/SecondaryInventory';
import './index.css';

const App: React.FC = () => {
  return (
    <div style={{
      margin: 0,
      padding: '20px',
      backgroundColor: '#111',
      color: 'white',
      fontFamily: 'sans-serif',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flex: 1
      }}>
        {/* Inventaire principal à gauche */}
        <div style={{
          border: '2px solid #444',
          borderRadius: '8px',
          backgroundColor: '#1a1a1a',
          padding: '15px',
          minWidth: '500px'
        }}>
          
          <Inventory />
        </div>

        {/* Inventaire joueur au centre */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        }}>
          <div style={{
            border: '2px solid #555',
            borderRadius: '8px',
            backgroundColor: '#1a1a1a',
            padding: '15px'
          }}>
            <h2 style={{
              fontSize: '1.2rem',
              marginBottom: '15px',
              color: '#ffaa00',
              textAlign: 'center'
            }}>
             Joueur
            </h2>
            <PlayerInventory />
          </div>
        </div>

        {/* Inventaire secondaire à droite */}
        <div style={{
          border: '2px solid #444',
          borderRadius: '8px',
          backgroundColor: '#1a1a1a',
          padding: '15px',
          minWidth: '300px'
        }}>
          <h2 style={{
            fontSize: '1.2rem',
            marginBottom: '15px',
            color: '#aa00ff',
            textAlign: 'center'
          }}>
            Coffre / Véhicule
          </h2>
          <SecondaryInventory />
        </div>
      </div>
      
      <div style={{
        marginTop: '2rem',
        fontSize: '0.875rem',
        color: '#888',
        textAlign: 'center'
      }}>
        Glissez-déposez les objets pour les déplacer entre les inventaires
      </div>
    </div>
  );
};

export default App;