// /**
//  * - Author: Nguyen Duc Nam
//  * - Student ID: 105544406
//  * - File: Pay.js
//  * - Description: page to confirm buying and shipping detail
//  */
// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Divider,
//   TextField,
//   Button,
//   FormControlLabel,
//   Radio,
// } from "@mui/material";
// import { styled } from "@mui/material/styles";
// import { useNavigate } from "react-router-dom";

// import EthIcon from "../../../images/icons/EthIcon.svg";
// import BackButton from "../../Elements/BackButton/BackButton";
// import { ethers, parseEther } from "ethers";
// import {
//   TRADE_ABI,
//   TRADE_ADDRESS,
// } from "../../../constants/constants";
// import axios from "axios";
// import { useLocation } from "react-router-dom";

// // Styled component for product images
// const Img = styled("img")({
//   width: "100%",
//   height: "100%",
//   objectFit: "cover",
//   margin: "auto",
//   display: "flex",
// });

// // Reusable info row
// const TextColumn = ({ label, value }) => (
//   <Box display="flex" justifyContent="space-between" alignItems="center">
//     <Typography variant="h5" fontSize={20}>
//       {label}
//     </Typography>
//     <Typography variant="h6" fontSize={20}>
//       {value}
//     </Typography>
//   </Box>
// );

// // ETH price display
// const Price = ({ price }) => (
//   <Typography
//     sx={{ display: "flex", alignItems: "center" }}
//     variant="h6"
//     fontSize={20}
//   >
//     {price}{" "}
//     <img
//       src={EthIcon}
//       alt="eth"
//       style={{ width: 18, height: 18, marginLeft: 4 }}
//     />
//   </Typography>
// );

// // Main Component
// export default function Pay({ ship = 0.5 }) {
//   const location = useLocation();
//   const { item, quantity } = location.state || {};

//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     phone: "",
//     address1: "",
//     city: "",
//     state: "",
//     country: "",
//   });

//   const productTotal = quantity * item.price;
//   const totalPrice = productTotal + ship;

//   const navigate = useNavigate();

//   const regex = {
//     phone: /^\d{10,15}$/,
//     name: /^[A-Za-z\s'-]{2,}$/,
//     address: /^.{5,}$/,
//   };

//   const isFormValid =
//     regex.name.test(form.firstName) &&
//     regex.name.test(form.lastName) &&
//     regex.phone.test(form.phone) &&
//     regex.address.test(form.address1) &&
//     regex.name.test(form.city) &&
//     regex.name.test(form.state) &&
//     regex.name.test(form.country);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });
//   const handlePayment = async () => {
//   try {
//     if (!window.ethereum) {
//       alert("Please install MetaMask!");
//       return;
//     }

//     const provider = new ethers.BrowserProvider(window.ethereum);
//     const signer = await provider.getSigner();

//     const tradeContract = new ethers.Contract(TRADE_ADDRESS, TRADE_ABI, signer);

//     const productId = item.id;
//     const note = `Product #${productId} - ${item.title}`;
//     const value = ethers.parseEther((item.price * quantity).toString());

//     // Optional: check if product exists and is not sold
// console.log("Product ID:", productId);
// const product = await tradeContract.products(productId);
// console.log("Fetched product:", product);

//     if (product.isSold) {
//       alert("This product is already sold.");
//       return;
//     }

//     // 💸 Perform the transaction
//     const tx = await tradeContract.buyProduct(productId, note, { value });
//     console.log("⏳ Waiting for transaction...");
//     const receipt = await tx.wait();
//     console.log("✅ Transaction completed:", receipt);

//     // Optional: save purchase to your backend
//     await axios.post("http://localhost:8000/api/purchases", {
//       product_id: productId,
//       eth_paid: item.price * quantity,
//       tx_hash: tx.hash,
//       full_name: `${form.firstName} ${form.lastName}`,
//       phone: form.phone,
//       address: `${form.address1}, ${form.city}, ${form.state}, ${form.country}`,
//       from_address: await signer.getAddress(),
//       to_address: product.seller,
//     });

//     localStorage.setItem(
//       "txData",
//       JSON.stringify({
//         txHash: tx.hash,
//         product: item.title,
//         price: item.price * quantity,
//       })
//     );

//     alert("✅ Payment successful!");
//     navigate("/paydone");

//   } catch (error) {
//     console.error("💥 Payment failed:", error);
//     alert("❌ Payment failed: " + (error?.reason || error?.message || "Unknown error"));
//   }
// };


//   return (
//     <Box padding={2} maxWidth={600} mx="auto">
//       <BackButton />
//       <Typography mt={1} gutterBottom variant="h4" fontSize={40}>
//         Check Out
//       </Typography>
//       <Divider />

//       {/* Product Info */}
//       <Paper sx={{ p: 2, my: 4 }}>
//         <Box
//           display="flex"
//           gap={4}
//           flexDirection={{ xs: "column", md: "row" }}
//           alignItems="center"
//         >
//           <Box
//             maxWidth={200}
//             maxHeight={200}
//             p={1}
//             borderRadius={5}
//             border="1px solid #89B35C"
//           >
//             <Img src={item.img} fit="contain" />
//           </Box>
//           <Box width={300}>
//             <TextColumn label="Product" value={item.title} />
//             <TextColumn label="Category" value={item.type} />
//             <TextColumn
//               label="Price/Unit"
//               value={<Price price={item.price} />}
//             />
//             <TextColumn label="Quantity" value={`${quantity} ${item.unit}`} />
//             <Divider sx={{ my: 2 }} />
//             <TextColumn label="TOTAL" value={<Price price={productTotal} />} />
//           </Box>
//         </Box>
//       </Paper>

//       {/* Shipping Address */}
//       <Typography mt={2} mb={1} variant="h4" fontSize={30}>
//         1. Shipping Address
//       </Typography>
//       <Box display="flex" gap={2} mb={2}>
//         <TextField
//           fullWidth
//           name="firstName"
//           label="First name"
//           placeholder="Jenny"
//           value={form.firstName}
//           onChange={handleChange}
//           error={!!form.firstName && !regex.name.test(form.firstName)}
//         />
//         <TextField
//           fullWidth
//           name="lastName"
//           label="Last name"
//           placeholder="Wilson"
//           value={form.lastName}
//           onChange={handleChange}
//           error={!!form.lastName && !regex.name.test(form.lastName)}
//         />
//       </Box>
//       <TextField
//         fullWidth
//         name="phone"
//         label="Your phone number"
//         value={form.phone}
//         onChange={handleChange}
//         error={!!form.phone && !regex.phone.test(form.phone)}
//         sx={{ mb: 2 }}
//       />
//       <TextField
//         fullWidth
//         name="address1"
//         label="Your address line 1"
//         value={form.address1}
//         onChange={handleChange}
//         error={!!form.address1 && !regex.address.test(form.address1)}
//         sx={{ mb: 2 }}
//       />
//       <TextField
//         fullWidth
//         name="address2"
//         label="Your address line 2 (optional)"
//         value={form.address2 || ""}
//         onChange={handleChange}
//         sx={{ mb: 2 }}
//       />
//       <Box display="flex" gap={2} mb={2}>
//         <TextField
//           fullWidth
//           name="city"
//           label="City"
//           value={form.city}
//           onChange={handleChange}
//           error={!!form.city && !regex.name.test(form.city)}
//         />
//         <TextField
//           fullWidth
//           name="state"
//           label="State"
//           value={form.state}
//           onChange={handleChange}
//           error={!!form.state && !regex.name.test(form.state)}
//         />
//         <TextField
//           fullWidth
//           name="country"
//           label="Country"
//           value={form.country}
//           onChange={handleChange}
//           error={!!form.country && !regex.name.test(form.country)}
//         />
//       </Box>

//       {/* Payment & Order Review */}
//       <Typography mt={4} mb={1} variant="h4" fontSize={30}>
//         2. Payment Method
//       </Typography>
//       <FormControlLabel
//         control={<Radio checked />}
//         label="Your linked wallet (0x1234abcd...)"
//       />
//       <Typography marginLeft={4}>Wallet Balance: 937.45 eth</Typography>

//       <Typography mt={4} mb={1} variant="h4" fontSize={30}>
//         3. Review Your Order
//       </Typography>
//       <TextColumn label="Total products" value="1" />
//       <TextColumn
//         label="Products Price"
//         value={<Price price={productTotal} />}
//       />
//       <TextColumn label="Shipping Price" value={<Price price={ship} />} />
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={1}
//       >
//         <Typography fontWeight="bold" variant="h5" fontSize={25}>
//           TOTAL
//         </Typography>
//         <Typography fontWeight="bold" variant="h6" fontSize={25}>
//           {totalPrice}{" "}
//           <img src={EthIcon} alt="eth" style={{ width: 20, height: 20 }} />
//         </Typography>
//       </Box>
//       <Divider />

//       <Button
//         sx={{ height: 50, mt: 2 }}
//         variant="contained"
//         color="primary"
//         disabled={!isFormValid}
//         onClick={handlePayment}
//       >
//         Confirm Payment
//       </Button>
//     </Box>
//   );
// }
