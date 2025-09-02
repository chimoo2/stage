import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import CreditScoreOutlinedIcon from "@mui/icons-material/CreditScoreOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AccessAlarmOutlinedIcon from "@mui/icons-material/AccessAlarmOutlined";


const features = [
  {
    icon: <ElectricBoltIcon fontSize="large" color="primary" />,
    title: "Fast Delivery",
    subTitle: "From $10 only",
  },
  {
    icon: <WorkspacePremiumOutlinedIcon fontSize="large" color="success" />,
    title: "Money Guarantee",
    subTitle: "7 days refund",
  },
  {
    icon: <AccessAlarmOutlinedIcon fontSize="large" color="warning" />,
    title: "365 Days",
    subTitle: "Free returns",
  },
  {
    icon: <CreditScoreOutlinedIcon fontSize="large" color="secondary" />,
    title: "Secure Payment",
    subTitle: "Protected system",
  },
];

const FeaturesSection = () => {
  const theme = useTheme();
  const isWide = useMediaQuery("(min-width:600px)");

  return (
    <Container
      sx={{
        mt: 4,
        py: 2,
        bgcolor: theme.palette.mode === "dark" ? "#111" : "#fafafa",
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <Stack
        divider={isWide ? <Divider orientation="vertical" flexItem /> : null}
        direction="row"
        flexWrap="wrap"
        alignItems="center"
        justifyContent="space-around"
      >
        {features.map((item, index) => (
          <FeatureBox
            key={index}
            icon={item.icon}
            title={item.title}
            subTitle={item.subTitle}
            isWide={isWide}
          />
        ))}
      </Stack>
    </Container>
  );
};

export default FeaturesSection;

const FeatureBox = ({ icon, title, subTitle, isWide }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        width: 240,
        display: "flex",
        alignItems: "center",
        gap: 2,
        py: 2,
        px: 1,
        flexGrow: 1,
        justifyContent: isWide ? "center" : "flex-start",
        transition: "transform 0.2s ease",
        "&:hover": { transform: "translateY(-4px)" },
      }}
    >
      {icon}
      <Box>
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: theme.palette.text.secondary }}
        >
          {subTitle}
        </Typography>
      </Box>
    </Box>
  );
};
