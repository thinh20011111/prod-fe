import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Typography from '@mui/material/Typography';
import Input from '@mui/material/Input';
import Button from 'src/components/Button/Button';
import { QRCodeCanvas } from 'qrcode.react';
import logo from 'src/assets/images/LogoEmso.svg';

const style = {
  position: 'absolute' as 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '1px solid #000',
  boxShadow: 24,
  p: 4
};

export default function DialogCreateInviteLink(props) {
  const { open, setOpen, inviteData } = props;
  const [isCopySuccess, setIsCopySuccess] = React.useState<boolean>(true);
  const handleClose = () => setOpen(false);
  const currentPath = window.location.origin;
  const linkRef = React.useRef(null);
  const inviteLink = `${currentPath}/invite/${inviteData?._id}`;
  const handleCopy = async () => {
    if (linkRef.current) {
      await navigator.clipboard.writeText(inviteLink);
      setIsCopySuccess(false);
    }
    try {
    } catch (error) {
      console.log(error);
    }
  };

  const imageSettings = {
    src: logo,
    height: 30,
    width: 30,
    excavate: true
  };

  return (
    <Box>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
      >
        <Fade in={open}>
          <Box sx={style}>
            <Typography id="transition-modal-title" variant="h6" component="h2">
              Link tham gia nhóm
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Input
                ref={linkRef}
                disabled
                fullWidth
                style={{ width: '100%' }}
                // inputProps="standard"
                value={inviteLink}
              />
              <Button
                icon={
                  isCopySuccess ? (
                    <i className="fa-solid fa-copy"></i>
                  ) : (
                    <i className="fa-solid fa-check"></i>
                  )
                }
                style={{ width: 'fit-content !important', padding: '2px 6px' }}
                action={handleCopy}
              />
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                flex: '1',
                marginTop: '25px'
              }}
            >
              <QRCodeCanvas
                size={200}
                value={inviteLink}
                level="H"
                fgColor="#373536"
                imageSettings={imageSettings}
              />
              <p
                style={{
                  fontSize: '13px',
                  opacity: 0.75,
                  width: '200px',
                  textAlign: 'center',
                  padding: '8px 0'
                }}
              >
                Mở EMSO Chat bấm quét QR để quét và xem trên điện thoại
              </p>
            </Box>
          </Box>
        </Fade>
      </Modal>
    </Box>
  );
}
