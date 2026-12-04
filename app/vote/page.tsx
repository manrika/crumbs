import CrumbsLogo from "@/app/components/CrumbsLogo";
import PageContainer, {
  PAGE_RESPONSIVE_MARGIN,
} from "@/app/components/PageContainer";
import { CrumbiesNominee } from "@/app/types";
import VotingForm from "@/app/vote/components/VotingForm";
import { createClient } from "@/lib/supabase/server";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

export default async function Vote() {
  const supabase = await createClient();

  const { data: nominees } = await supabase
    .from("crumbies_nominees")
    .select(
      `
    *,
    flavour:flavours (
      name
    )
  `,
    )
    .overrideTypes<CrumbiesNominee[]>();

  return (
    <PageContainer showLogo={false} noMargin>
      {/* DESKTOP HERO */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          width: "100%",
          aspectRatio: "2.5 / 1",
          minHeight: 280,
          overflow: "hidden",
          backgroundColor: "#BEACD0",
        }}
      >
        {/* Left: Red carpet image */}
        <Box
          sx={{
            position: "relative",
            width: "38.3%",
            flexShrink: 0,
          }}
        >
          <Image
            src="/images/crumbies_red_carpet_light_square.png"
            alt="Crumbies red carpet"
            fill
            priority
            sizes="40vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </Box>

        {/* Right: Branding and text */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            px: 3,
            py: 6,
          }}
        >
          <CrumbsLogo inverseColour />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(14px, 1vw, 18px)",
                  letterSpacing: "0.12em",
                  color: "#fff",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  textAlign: "center",
                }}
              >
                Introducing
              </Typography>

              <Box>
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(36px, 3.2vw, 64px)",
                    color: "#fff",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                    textAlign: "center",
                  }}
                >
                  The 2026
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(36px, 3.2vw, 64px)",
                    color: "#fff",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                    textAlign: "center",
                  }}
                >
                  Crumbies nominees
                </Typography>
              </Box>
            </Box>
          </Box>

          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: 11,
              color: "#361D00",
              letterSpacing: "0.3px",
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            Vote by 30th December for a chance to{" "}
            <Box component="span" sx={{ textDecoration: "underline" }}>
              win
            </Box>{" "}
            a box of cookies!
          </Typography>
        </Box>
      </Box>

      {/* MOBILE HERO - YOUR EXISTING DESIGN */}
      <Box
        sx={{
          display: { xs: "block", md: "none" },
          position: "relative",
          width: "100%",
        }}
      >
        <Image
          src="/images/crumbies_red_carpet_light_square.png"
          alt="Crumbies red carpet"
          width={0}
          height={0}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            p: "24px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <CrumbsLogo inverseColour />

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 800,
                fontSize: "10px",
                color: "#fff",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                lineHeight: 1.1,
                textAlign: "center",
                width: "100%",
              }}
            >
              Introducing
            </Typography>

            <Box>
              {["The 2026", "Crumbies nominees"].map((text) => (
                <Typography
                  key={text}
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 900,
                    fontSize: "24px",
                    color: "#fff",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                    textAlign: "center",
                    width: "100%",
                  }}
                >
                  {text}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* MOBILE-ONLY VOTING MESSAGE */}
      <Box sx={{ display: { xs: "block", md: "none" } }}>
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: 12,
            color: "#361D00",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            textAlign: "center",
            px: "8px",
            py: "8px",
          }}
        >
          Vote by 30th December for a chance to{" "}
          <Box component="span" sx={{ textDecoration: "underline" }}>
            win
          </Box>{" "}
          a box of cookies!
        </Typography>
      </Box>
      <Box sx={{ px: PAGE_RESPONSIVE_MARGIN }}>
        <VotingForm nominees={nominees || []} />
      </Box>
    </PageContainer>
  );
}
