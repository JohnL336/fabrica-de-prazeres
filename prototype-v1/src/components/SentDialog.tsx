import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import Slide from '@mui/material/Slide'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'
import useMediaQuery from '@mui/material/useMediaQuery'
import type { Theme } from '@mui/material/styles'
import type { TransitionProps } from '@mui/material/transitions'
import { forwardRef, type ReactElement, type ReactNode, type Ref } from 'react'

/** The success sheet slides up from the bottom on phones */
const SlideUp = forwardRef(function SlideUp(props: TransitionProps & { children: ReactElement }, ref: Ref<unknown>) {
  return <Slide direction="up" ref={ref} {...props} />
})

type Action = { label: string; href?: string; onClick?: () => void; target?: string }

/**
 * One confirmation pop-up for every form (event enquiry, group visit, artist work, newsletter).
 * Centred dialog on desktop, bottom sheet on phones. Tick, title, one line, "what happens next"
 * steps, then a primary and a text button (both large).
 * - onClose: the × and the backdrop. onDone runs after the close animation, so the text
 *   doesn't blank out while the dialog fades (that is where forms reset).
 */
export function SentDialog({ open, onClose, onDone, title, text, steps, primary, secondary }: {
  open: boolean
  onClose: () => void
  onDone?: () => void
  title: ReactNode
  text: ReactNode
  steps?: [string, string][]
  primary: Action
  secondary: Action
}) {
  const phone = useMediaQuery((t: Theme) => t.breakpoints.down('sm'))
  const act = (a: Action) => ({ href: a.href, target: a.target, rel: a.target ? 'noreferrer' : undefined, onClick: a.onClick })

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md" aria-labelledby="sent-title"
      slots={{ transition: phone ? SlideUp : undefined }}
      slotProps={{
        transition: { onExited: onDone },
        container: { sx: { alignItems: { xs: 'flex-end', sm: 'center' } } },
        paper: { sx: { borderRadius: 3, '@media (max-width: 599.95px)': { m: 0, width: '100%', maxWidth: '100%', borderBottomLeftRadius: 0, borderBottomRightRadius: 0, maxHeight: '90dvh' } } },
      }}>
      {/* zIndex: the scrolling content below would otherwise sit over the button and swallow the click */}
      <IconButton aria-label="Close" onClick={onClose} sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}><CloseIcon /></IconButton>
      <DialogContent sx={{ textAlign: 'center', px: { xs: 3, md: 5 }, pt: { xs: 5, md: 6 }, pb: { xs: 3, md: 5 } }}>
        <CheckIcon sx={{ fontSize: 64, color: 'tertiary.main' }} />
        <Typography id="sent-title" variant="h4" sx={{ mt: 1 }}>{title}</Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1.5 }}>{text}</Typography>

        {steps?.length ? (
          <Box sx={{ mt: 8 }}>
            <Stepper activeStep={0} alternativeLabel={!phone} orientation={phone ? 'vertical' : 'horizontal'}
              sx={{ '& .MuiStepLabel-vertical .MuiStepLabel-iconContainer': { pr: 2 }, '& .MuiStepIcon-root.Mui-active': { color: 'tertiary.main' }, '& .MuiStepIcon-root.Mui-active .MuiStepIcon-text': { fill: (t) => t.palette.tertiary.contrastText }, textAlign: 'center' }}>
              {steps.map(([t, d]) => (
                <Step key={t} expanded sx={{ px: { sm: 2 } }}>
                  <StepLabel optional={<Typography variant="body2" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>{d}</Typography>}>
                    <Typography variant="subtitle1" component="span">{t}</Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        ) : null}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, justifyContent: 'center', mt: 8 }}>
          <Button variant="contained" size="large" {...act(primary)}>{primary.label}</Button>
          <Button variant="text" size="large" {...act(secondary)}>{secondary.label}</Button>
        </Box>
      </DialogContent>
    </Dialog>
  )
}
