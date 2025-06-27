/**
 * - Author: Tran Minh Hai
 * - Student ID:105550542
 * - File: About.js
 * - Description: the about page
 */
import { Typography, Grid, Card, CardContent, CardMedia } from "@mui/material";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { styled } from "@mui/material/styles";
import PartnerData from "../../../Data/PartnerData.js";
import person1 from "../../../images/about2.png";
import person2 from "../../../images/about3.png";
import person3 from "../../../images/about4.png";
import person4 from "../../../images/about5.png";
import github from "../../../images/about6.svg";
import drive from "../../../images/about7.svg";
import figma from "../../../images/about8.svg";
import "./About.css";

export default function About() {
  const InfoCard = ({ title, description, imageSrc, link }) => {
    return (
      <Grid item xs={12} md={4} lg={4} xl={4}>
        <Item>
          <div
            style={{
              width: "400px",
              height: "450px",
              padding: 45,
              paddingBottom: 80,
              background: "#FEFAE0",
              borderRadius: 20,
              flexDirection: "column",
              justifyContent: "flex-start",
              alignItems: "center",
              gap: 46,
              display: "inline-flex",
            }}
          >
            <div
              style={{
                height: "30vh",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "center",
                gap: 30,
                display: "flex",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#89B35C",
                  fontSize: 60,
                  fontFamily: "Covered By Your Grace",
                  fontWeight: "400",
                  wordWrap: "break-word",
                }}
              >
                {title}
              </div>

              <div
                style={{
                  alignSelf: "stretch",
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#404A45",
                  fontFamily: "Gabarito",
                  fontWeight: "500",
                  wordWrap: "break-word",
                }}
              >
                {description}
              </div>
            </div>

            <Box
              component="a"
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              width={"40%"}
              sx={{
                borderRadius: "50%",
                transition: "transform 0.2s ease",
                "&:hover": {
                  transform: "scale(1.1)",
                },
              }}
            >
              <img
                src={imageSrc}
                alt="img"
                width={"100%"}
                style={{ marginBottom: "20px" }}
                loading="lazy"
              />
            </Box>
          </div>
        </Item>
      </Grid>
    );
  };

  const Item = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(1),
    textAlign: "center",
  }));
  return (
    <>
      {/* Page 1 */}
      <section style={{ width: "100%", height: "100vh" }}>
        <div className="container">
          <div
            className="cover1"
            style={{ width: "100%", height: "100%", position: "relative" }}
          >
            <div
              style={{
                width: "53vw",
                left: "10vw",
                top: "15vh",
                position: "absolute",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                gap: 40,
                display: "inline-flex",
              }}
            >
              <div>
                <h1>About Us!</h1>
              </div>
              <div>
                <h3>See our Staff and Stuff!!</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Page 2 */}
      <div style={{ height: "50px", width: "100%" }}></div>
      <div className="title" style={{ fontFamily: "Covered By Your Grace" }}>
        Our Partners
      </div>
      <Box
        mt={8}
        style={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: "0",
        }}
      >
        <Grid container spacing={3} justifyContent="center">
          {PartnerData.map((partner, index) => (
            <Grid item xs={12} sm={6} md={4} lg={4} xl={3} key={index}>
              <Card
                sx={{
                  height: 220,
                  width: 220,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2,
                  borderRadius: 2,
                  boxShadow: 3,
                }}
              >
                <CardMedia
                  component="img"
                  height="140"
                  image={partner.logo}
                  alt={`${partner.name} logo`}
                  sx={{
                    height: 100,
                    maxWidth: 140,
                    objectFit: "contain",
                    mb: 1,
                  }}
                />
                <CardContent
                  sx={{ alignContent: "center", textAlign: "center" }}
                >
                  <Typography variant="h4">{partner.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Page 3 */}

      <div style={{ height: "25px", width: "100%" }}></div>
      <div className="title" style={{ fontFamily: "Covered By Your Grace" }}>
        Meet our Developers
      </div>

      <Box
        sx={{ flexGrow: 1 }}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Grid
          container
          spacing={2}
          marginLeft={"5%"}
          marginRight={"5%"}
          justifyContent="center"
        >
          <Grid item xs={12} md={2} xl={2}>
            <Item>
              <img
                src={person1}
                alt="Developer"
                style={{ width: "250px" }}
                loading="lazy"
              />
              <div
                style={{
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#04000B",
                  fontSize: 20,
                  fontFamily: "Gabarito",
                  fontWeight: "600",
                  wordWrap: "break-word",
                }}
              >
                Le Mai Chi
              </div>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#49A760",
                  fontSize: 18,
                  fontFamily: "Gabarito",
                  fontWeight: "300",
                  wordWrap: "break-word",
                }}
              >
                Student ID: 105555880
              </div>
            </Item>
          </Grid>
          <Grid item xs={12} md={2} xl={2}>
            <Item>
              <img
                src={person2}
                alt="Developer"
                style={{ width: "250px" }}
                loading="lazy"
              />
              <div
                style={{
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#04000B",
                  fontSize: 20,
                  fontFamily: "Gabarito",
                  fontWeight: "600",
                  wordWrap: "break-word",
                }}
              >
                Nguyen Duc Nam
              </div>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#49A760",
                  fontSize: 18,
                  fontFamily: "Gabarito",
                  fontWeight: "300",
                  wordWrap: "break-word",
                }}
              >
                Student ID: 105544406
              </div>
            </Item>
          </Grid>
          <Grid item xs={12} md={2} xl={2}>
            <Item>
              <img
                src={person3}
                alt="Developer"
                style={{ width: "250px" }}
                loading="lazy"
              />
              <div
                style={{
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#04000B",
                  fontSize: 20,
                  fontFamily: "Gabarito",
                  fontWeight: "600",
                  wordWrap: "break-word",
                }}
              >
                Tran Minh Hai
              </div>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#49A760",
                  fontSize: 18,
                  fontFamily: "Gabarito",
                  fontWeight: "300",
                  wordWrap: "break-word",
                }}
              >
                Student ID: 105550542
              </div>
            </Item>
          </Grid>
          <Grid item xs={12} md={2} xl={2}>
            <Item>
              <img
                src={person4}
                alt="Developer"
                style={{ width: "250px" }}
                loading="lazy"
              />
              <div
                style={{
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#04000B",
                  fontSize: 20,
                  fontFamily: "Gabarito",
                  fontWeight: "600",
                  wordWrap: "break-word",
                }}
              >
                Nguyen Thanh Tai
              </div>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  textAlign: "center",
                  justifyContent: "center",
                  display: "flex",
                  flexDirection: "column",
                  color: "#49A760",
                  fontSize: 18,
                  fontFamily: "Gabarito",
                  fontWeight: "300",
                  wordWrap: "break-word",
                }}
              >
                Student ID: 104808635
              </div>
            </Item>
          </Grid>
        </Grid>
      </Box>

      {/* Page our work */}
      <div style={{ height: "50px", width: "100%" }}></div>
      <div className="title" style={{ fontFamily: "Covered By Your Grace" }}>
        See Our Work
      </div>

      <Grid
        container
        spacing={1}
        sx={{
          marginTop: "20px",
          marginBottom: "20px",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <InfoCard
          title="Figma"
          description="This is where the magic begins! Explore our most original designs and protoypes!"
          imageSrc={figma}
          link="https://www.figma.com/design/bMn4GLC6ttgl3s8mzWY4QJ/Block-Blast?node-id=3-9617&p=f&t=Y5CXn4TApSGv71p6-0"
        />
        <InfoCard
          title="Github"
          description="Interested in building the same website, feel free to use ours as reference!"
          imageSrc={github}
          link="https://github.com/COS30049-SUVHN/group-project-may-2025-gr6"
        />
        <InfoCard
          title="Drive"
          description="Not sure how our site work? Here is the full documentation! Sit back and enjoy!"
          imageSrc={drive}
          link="https://drive.google.com/drive/folders/1osdkF63_go87mxDgrwCJ9asuMs0RgI0z?fbclid=IwY2xjawKv8_tleHRuA2FlbQIxMQABHss4sHtZkaApN_2k5CCAKSQpkiSxI5lj7MxMjqmzSfG1ukzXca_yLcESwTje_aem_LBDzx3yv4CboX6VuFtUAxg"
        />
      </Grid>
      <div style={{ height: "50px", width: "100%" }}></div>
    </>
  );
}
