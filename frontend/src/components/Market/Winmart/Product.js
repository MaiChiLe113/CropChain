import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProducData from '../../../Data/ProductData';
import ProductsData from '../../../Data/ProductData';
import {
  Stepper,
  Step,
  StepLabel,
  Box,
  Button,
  Typography,
  TextField,
  Radio,
  ButtonBase,
  useTheme,
} from '@mui/material';


export default function ProductForm() {
   const navigate = useNavigate();

   const { id: productID } = useParams();
   const IsEdit = !!productID

   const [product, setProduct] = useState({
      id: "",
      title: "",
      image: "",
      price: "",
      unit: "",
      shordescription: "",
      stocks: "",
      type: "",

   })

   useEffect(() =>{
      if (IsEdit) {
         const productFound = ProducData.find((p) => p.id === Number(productID));
         if (productFound) {setProduct(productFound); }
      }
   }, [IsEdit, productID]);

   const HandleChange = (field) => (e) => {
      setProduct({...product, [field]: e.target.value})
   }

   const HandleSave =() => {
      if (IsEdit) {
         const i = ProductsData.findIndex((p) => p.id === productID)
         if ( i !== -1) {
            ProductsData[i] = product
            console.log("Edited product:", product);
         } 
      } else {
         const newProduct = {
            ...product, 
            id: (ProductsData.length)
         }
         ProductsData.push(newProduct);
         console.log("Added new product:", newProduct);
      }
      console.log("Updated productsData:", ProductsData);
      navigate("/Market")
   }


   return(
      <Box sx={{ width: '100%', maxWidth: 500, mx: 'auto', p: 3, alignContent:'center', marginTop:'5%' }}>
         <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
           &lt; Back
         </Button>

         <Typography variant="h4" fontSize={50} sx={{ margin: '20px' }}>
            {IsEdit ? 'Edit Product' : 'New Product'}
         </Typography>

         <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField 
              label="Product Name"
              value={product.title}
              onChange={HandleChange('title')}
              required
            />
            <TextField 
              label="Image URL"
              value={product.image}
              onChange={HandleChange('image')}
              required
            />
            {product.image && (
               <Box mt={2} sx={{ display: 'flex', justifyContent: 'center' }}>
                 <img
                   src={product.image}
                   alt="Preview"
                   style={{
                     maxWidth: '100%',
                     maxHeight: '200px',
                     objectFit: 'contain',
                     borderRadius: 8,
                     border: '1px solid #ccc',
                     padding: 4,
                   }}
                   //ts not working, fix later
                  //  onError={(e) => {
                  //    e.target.onerror = null; // Prevents looping
                  //    e.target.src = 'https://via.placeholder.com/200x150?text=Image+not+found';
                  //  }}
                 />
               </Box>
            )}
            <TextField 
              label="Price"
              value={product.price}
              onChange={HandleChange('price')}
              
              required
            />
            <TextField 
              label="Unit (e.g. kg, pack)"
              value={product.unit}
              onChange={HandleChange('unit')}
              required
            />
            <TextField 
              label="Short Description"
              value={product.shordescription}
              onChange={HandleChange('shordescription')}
              multiline
              rows={2}
            />
            <TextField 
              label="Stocks"
              value={product.stocks}
              onChange={HandleChange('stocks')}
              type="number"
              required
            />
            <TextField 
              label="Type (e.g. fruit, vegetable)"
              value={product.type}
              onChange={HandleChange('type')}
              required
            />
         </Box>

         <Button variant="contained" color="primary" onClick={HandleSave}>
                     Submit
                   </Button>


      
      </Box>
    
   )
}