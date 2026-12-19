import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
//@ts-ignore
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import MessageService from "../../services/MessageService";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");
  const [contactForm, setContactForm] = React.useState({
    messageName: "",
    messageEmail: "",
    messageText: "",
  });
  const [sending, setSending] = React.useState(false);

  /** HANDLERS **/

  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const handleContactField =
    (field: keyof typeof contactForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setContactForm({ ...contactForm, [field]: e.target.value });
    };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.messageName || !contactForm.messageEmail || !contactForm.messageText) return;

    try {
      setSending(true);
      const messageService = new MessageService();
      await messageService.createMessage(contactForm);
      await sweetTopSmallSuccessAlert("Message sent!");
      setContactForm({ messageName: "", messageEmail: "", messageText: "" });
    } catch (err) {
      await sweetErrorHandling(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={"help-page"}>
      <Container className={"help-container"}>
        <Box className={"help-hero"}>
          <Box className={"help-hero-deco"} />
          <Typography className={"help-hero-title"}>How can we help you?</Typography>
          <Typography className={"help-hero-sub"}>
            Questions about orders, payment or shipping — find your answer right here.
          </Typography>
        </Box>
        <TabContext value={value}>
          <Box className={"help-menu"}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="lab API tabs example"
                className={"table_list"}
              >
                <Tab label="TERMS" value={"1"} />
                <Tab label="FAQ" value={"2"} />
                <Tab label="CONTACT" value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack>
            <Stack className={"help-main-content"}>
              <TabPanel value={"1"}>
                <Stack className={"rules-box"}>
                  <Box className={"rules-frame"}>
                    {terms.map((value, number) => {
                      return <p key={number}>{value}</p>;
                    })}
                  </Box>
                </Stack>
              </TabPanel>
              <TabPanel value={"2"}>
                <Stack className={"accordion-menu"}>
                  {faq.map((value, number) => {
                    return (
                      <Accordion key={number}>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1a-content"
                          id="panel1a-header"
                        >
                          <Typography>{value.question}</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography>{value.answer}</Typography>
                        </AccordionDetails>
                      </Accordion>
                    );
                  })}
                </Stack>
              </TabPanel>
              <TabPanel value={"3"}>
                <Stack className={"admin-letter-box"}>
                  <Stack className={"admin-letter-container"}>
                    <Box className={"admin-letter-frame"}>
                      <span>Contact us!</span>
                      <p>Fill out below form to send a message!</p>
                    </Box>
                    <form
                      className={"admin-letter-frame"}
                      onSubmit={handleContactSubmit}
                    >
                      <div className={"admin-input-box"}>
                        <label>Your name</label>
                        <input
                          type={"text"}
                          name={"messageName"}
                          placeholder={"Type your name here"}
                          value={contactForm.messageName}
                          onChange={handleContactField("messageName")}
                          required
                        />
                      </div>
                      <div className={"admin-input-box"}>
                        <label>Your email</label>
                        <input
                          type={"email"}
                          name={"messageEmail"}
                          placeholder={"Type your email here"}
                          value={contactForm.messageEmail}
                          onChange={handleContactField("messageEmail")}
                          required
                        />
                      </div>
                      <div className={"admin-input-box"}>
                        <label>Message</label>
                        <textarea
                          name={"messageText"}
                          placeholder={"Your message"}
                          value={contactForm.messageText}
                          onChange={handleContactField("messageText")}
                          required
                        ></textarea>
                      </div>
                      <Box
                        display={"flex"}
                        justifyContent={"flex-end"}
                        sx={{ mt: "30px" }}
                      >
                        <Button type={"submit"} variant="contained" disabled={sending}>
                          Send
                        </Button>
                      </Box>
                    </form>
                  </Stack>
                </Stack>
              </TabPanel>
            </Stack>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
