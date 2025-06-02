
// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './assets/styles/main.scss';
//import './assets/styles/main.css';
//import './index.css';
import { debugData } from './utils/debugData';

// Debug data pour le développement
debugData([
  {
    action: 'setupInventory',
    data: {
      leftInventory: {
        name: 'player',
        label: 'Inventaire',
        type: 'player',
        slots: 50,
        weight: 15000,
        maxWeight: 120000,
        items: {
          1: {
            slot: 1,
            inventory: 'player',
            item: {
              name: 'bread',
              label: 'Pain',
              weight: 200,
              count: 5,
              type: 'item_standard',
              useable: true,
              rare: false,
              canRemove: true,
              description: 'Un délicieux pain frais'
            },
            count: 5,
            weight: 1000
          },
          2: {
            slot: 2,
            inventory: 'player',
            item: {
              name: 'water',
              label: 'Eau',
              weight: 300,
              count: 3,
              type: 'item_standard',
              useable: true,
              rare: false,
              canRemove: true,
              description: 'Une bouteille d\'eau pure'
            },
            count: 3,
            weight: 900
          }
        }
      },
      rightInventory: {
        name: 'container_123',
        label: 'Coffre',
        type: 'container',
        slots: 20,
        weight: 5000,
        maxWeight: 50000,
        items: {}
      },
      itemsList: {
        bread: {
          name: 'bread',
          label: 'Pain',
          weight: 200,
          count: 1,
          type: 'item_standard',
          useable: true,
          rare: false,
          canRemove: true,
          description: 'Un délicieux pain frais'
        },
        water: {
          name: 'water',
          label: 'Eau',
          weight: 300,
          count: 1,
          type: 'item_standard',
          useable: true,
          rare: false,
          canRemove: true,
          description: 'Une bouteille d\'eau pure'
        }
      },
      hotbar: {
        1: {
          slot: 1,
          inventory: 'hotbar',
          item: {
            name: 'bread',
            label: 'Pain',
            weight: 200,
            count: 2,
            type: 'item_standard',
            useable: true,
            rare: false,
            canRemove: true
          },
          count: 2,
          weight: 400
        }
      }
    }
  }
], 500);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);