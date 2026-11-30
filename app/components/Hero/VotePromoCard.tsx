"use client";

import Button from "@/app/components/Button";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

import { useRouter } from "next/navigation";

const VotePromoCard: React.FC = () => {
  const router = useRouter();

  const onPress = () => {
    router.push("/vote");
  };

  return (
    <Box
      sx={{
        position: "relative",
        minWidth: "320px",
        width: "320px",
        minHeight: "480px",
        height: "480px",
        borderRadius: "24px",
        overflow: "hidden",
        flexShrink: 0,
        scrollSnapAlign: "start",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background image */}
      <Image
        src="/images/crumbies_red_carpet_light.png"
        alt="yadda"
        fill
        sizes="320px"
        style={{
          objectFit: "cover",
        }}
      />

      {/* Dark gradient overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 35%, transparent 65%)",
          zIndex: 1,
        }}
      />

      {/* Text on top of image */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          mt: "24px",
          p: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 900,
              fontSize: 38,
              color: "#361D00",
              letterSpacing: "8%",
              textTransform: "uppercase",
              lineHeight: 1.2,
              textAlign: "center",
            }}
          >
            Win a box of cookies
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              color: "#fff",
              letterSpacing: "8%",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            Cast your vote in the Crumbies Awards 2026 for a chance to win.
          </Typography>
        </Box>
        <Button variant="outlined" label="Vote now" onPress={onPress} />
      </Box>
    </Box>
  );
};

export default VotePromoCard;
