import React from "react";
import { FaTwitter } from "react-icons/fa";
import { generateTweets } from "../../scripts/generateTweetsAndEmail";
import Toast from "../Common/Toast/Toast";

function GetTweets() {
  const [open, setOpen] = React.useState(false);
  const [errMsg, setErrMsg] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);

  async function GetTweets() {
    try {
      setIsGenerating(true);
      await generateTweets();
      setOpen(true);
      setErrMsg("Tweets sent successfully on email!");
    } catch (error) {
      setOpen(true);
      setErrMsg("Error sending tweets and email!");
    } finally {
      setIsGenerating(false);
    }
  }

  const handleClose = React.useCallback(() => setOpen(false), []);

  return (
    <div>
      <div>
        <button
          onClick={GetTweets}
          style={{ cursor: "pointer" }}
          disabled={isGenerating}
        >
          <FaTwitter size={20} />
          Generate Tweets
        </button>
      </div>
      <Toast open={open} message={errMsg} onClose={handleClose} />
    </div>
  );
}

export default GetTweets;
