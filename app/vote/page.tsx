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
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(300px, 0.8fr) minmax(0, 1.2fr)",
          },
          alignItems: "start",
          gap: {
            xs: 0,
            md: 4,
          },
          px: {
            xs: 0,
            md: 4,
            lg: 8,
          },
        }}
      >
        {/* LEFT COLUMN - IMAGE */}
        <Box
          sx={{
            position: {
              xs: "relative",
              md: "sticky",
            },
            top: {
              md: "24px",
            },
            width: "100%",
            minWidth: 0,
            alignSelf: "start",
          }}
        >
          <Image
            src="/images/crumbies_red_carpet_light_square.png"
            alt="Crumbies red carpet"
            width={1000}
            height={1000}
            priority
            sizes="(max-width: 900px) 100vw, 40vw"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              p: "24px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <CrumbsLogo inverseColour />

            {/* Keep your existing heading Typography here */}
          </Box>
        </Box>

        {/* RIGHT COLUMN - VOTING FORM */}
        <Box
          sx={{
            px: {
              xs: PAGE_RESPONSIVE_MARGIN.xs,
              md: 0,
            },
            py: {
              xs: 1,
              md: 3,
            },
            minWidth: 0,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 800,
              fontSize: 12,
              color: "#361D00",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              textAlign: {
                xs: "center",
                md: "left",
              },
              py: 2,
            }}
          >
            Vote by 30th December for a chance to{" "}
            <Box component="span" sx={{ textDecoration: "underline" }}>
              win
            </Box>{" "}
            a box of cookies!
          </Typography>

          <VotingForm nominees={nominees || []} />
        </Box>
      </Box>
    </PageContainer>
  );
}
