/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: SupplyData.js
 * - Description: data file for traceability
 */
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import ListAltIcon from '@mui/icons-material/ListAlt';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import StoreIcon from '@mui/icons-material/Store';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
const steps = [
  {
    label: 'Primary Producer',
    icon: <HomeWorkIcon />,
    date: '2025-5-21 06:00',
    location: 'Farm A – Hoa Binh',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2025-5-21 7:30',
    location: 'Dept. of Agriculture – Hoa Binh',
  },
  {
    label: 'Food Manufacturer',
    icon: <WarehouseIcon />,
    date: '2025-5-21 11:00',
    location: 'Factory B – Hanoi',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2025-5-21 14:15',
    location: 'Food Safety Office – Hanoi',
  },
  {
    label: 'Wholesaler',
    icon: <StoreIcon />,
    date: '2025-5-21 21:00',
    location: 'Warehouse C – Hanoi',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2025-5-22 8:45',
    location: 'Trade Inspection – Hanoi',
  },
  {
    label: 'Retailer',
    icon: <StoreIcon />,
    date: '2025-5-22 08:50',
    location: 'Store D – Hanoi',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2025-5-22 10:00',
    location: 'Retail Inspection – Hanoi',
  },
    {
    label: 'Inspection',
    icon: <CheckCircleIcon />,
    date: '2025-5-22 11:30',
    location: 'Final Verification – System Log',
  },
  {
    label: 'Customer',
    icon: <ShoppingCartIcon />,
    date: '2025-5-22 13:00',
    location: 'WinEco – Hanoi',
  },

];

export default steps;