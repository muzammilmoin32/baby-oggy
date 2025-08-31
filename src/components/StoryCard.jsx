import { Box, Typography } from "@mui/material";
import { makeStyles } from "../utils/theme";
import storyHead from "../assets/storyhead.svg";
import babyOggy from "../assets/babyoggy.png";

const useStyles = makeStyles()((theme) => ({
  root: {
    maxWidth: "70%",
    background: "white",
    border: `1px solid #93CFFA`,
    borderRadius: "50px",
    position: "relative",
    padding: "90px",
    margin: "auto",
    marginTop: "80px",
    [theme.breakpoints.down("md")]:{
      marginTop: "142px",
    },

    boxShadow:
      "10.363451957702637px -10.363451957702637px 44.90829086303711px 0px #4966FF38, -10.363451957702637px 10.363451957702637px 37.999324798583984px 0px #82FFE34A",

    "@media screen and (max-width: 1920px)": {
      // maxWidth: "65%",
    },

    [theme.breakpoints.down("md")]: {
      // marginTop: "2rem",
      // marginBottom: "4rem",
      // marginTop: "5vh",
      maxWidth: "95%",
      padding: "2rem 2rem",
    },
  },

  storyHead: {
    position: "absolute",
    // top: -22,
    // left: "50%",
    // transform: "translateX(-50%)",
    [theme.breakpoints.down(405)]: {
      width: "90%",
      top: "-20px",
    },
    [theme.breakpoints.down("md")]: {
      transform: "scale(0.5)",
    },
    WebkitTransform: "scale(0.5)",
    MozTransform: "scale(0.5)",
    MsTransform: "scale(0.5)",
    transform: "scale(0.5)",
    top: "-30px",
    right: "0px",
    left: "0px",
    margin: "0 auto",
  },

  babyOggy: {
    position: "absolute",
    // left: "-18%",
    bottom: "-6%",

    left: "-203px",
    [theme.breakpoints.down("md")]: {
      display: "none",
      bottom: "-50%",
    },
    // [theme.breakpoints.down(1450)]: {
    //   left: "-23%",
    //   bottom: "-4%",
    // },
  },
}));

const StoryCard = () => {
  const { classes } = useStyles();

  return (
    <Box className={classes.root}>
      <img src={storyHead} className={classes.storyHead} />

      <Typography>
        Baby Oggy Inu – where baby steps meet moon leaps! 🌕✨
      </Typography>
      <br />
      <Typography>
        Remember the frenzy around Oggy Inu? Yep, that moon mission was out of
        this world! 🚀🌌 But fear not, fellow crypto enthusiasts! For those who
        missed the rocket to riches, we&apos;ve got something even better: Baby
        Oggy Inu, the tiniest, fluffiest, and most adorable addition to the
        crypto family! 🍼🚀
      </Typography>
      <br />
      <Typography>
        Why babies, you ask? Well, who can resist those chubby cheeks and tiny
        paws? Certainly not us! Plus, we&apos;ve all seen those baby tokens like
        BabyDoge taking off faster than a toddler running after an ice cream
        truck! 🍦👶
      </Typography>
      <br />
      <Typography>
        So, buckle up, Oggiayans! Baby Oggy Inu is not just another token;
        it&apos;s a fluffy, giggly, and oh-soloveable meme coin that&apos;s
        bound to make you smile wider than a kid in a candy store!
      </Typography>
      <br />
      <Typography>
        At Baby Oggy Inu, we understand that not everyone had the opportunity to
        be a part of the initial Oggy Inu frenzy. That&apos;s why our mission is
        clear: to provide a second chance for those who missed out and make Baby
        Oggy Inu a project that resonates with both new and experienced
        investors. We aim to replicate and enhance the success of Oggy Inu by
        combining the power of a strong community, innovative tokenomics, and,
        of course, the irresistible charm of a baby-themed token.
      </Typography>
      <br />
      <Typography>
        Join us on this exciting journey as we embark on the adventure of
        creating a thriving and successful community-driven project. Whether
        you&apos;re a crypto veteran or a newcomer to the space, Baby Oggy Inu
        welcomes you with open arms. Get ready to experience the magic of baby
        tokens and be a part of something truly special. Together, we&apos;ll
        make Baby Oggy Inu the next big success story in the world of
        cryptocurrency!
      </Typography>

      <img src={babyOggy} className={classes.babyOggy} />
    </Box>
  );
};

export default StoryCard;
