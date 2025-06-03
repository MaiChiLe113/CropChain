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
    date: '2024-12-20 08:00',
    location: 'Farm A – Hòa Bình',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2024-12-20 10:30',
    location: 'Dept. of Agriculture – Hòa Bình',
  },
  {
    label: 'Food Manufacturer',
    icon: <WarehouseIcon />,
    date: '2024-12-21 09:00',
    location: 'Factory B – Hà Nội',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2024-12-21 14:15',
    location: 'Food Safety Office – Hà Nội',
  },
  {
    label: 'Wholesaler',
    icon: <StoreIcon />,
    date: '2024-12-22 11:00',
    location: 'Warehouse C – Bắc Ninh',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2024-12-22 13:45',
    location: 'Trade Inspection – Bắc Ninh',
  },
  {
    label: 'Retailer',
    icon: <StoreIcon />,
    date: '2024-12-23 08:30',
    location: 'Store D – Hà Nội',
  },
  {
    label: 'Control Authority',
    icon: <ListAltIcon />,
    date: '2024-12-23 10:00',
    location: 'Retail Inspection – Hà Nội',
  },
  {
    label: 'Customer',
    icon: <ShoppingCartIcon />,
    date: '2024-12-24 16:00',
    location: 'Customer Delivery – Hà Nội',
  },
  {
    label: 'Inspection',
    icon: <CheckCircleIcon />,
    date: '2024-12-24 17:30',
    location: 'Final Verification – System Log',
  },
];

export default steps;