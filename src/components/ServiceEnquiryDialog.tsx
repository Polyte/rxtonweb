import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Send } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

interface ServiceEnquiryDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  service?: string;
  // Legacy props support
  isOpen?: boolean;
  onClose?: () => void;
  serviceName?: string;
}

export function ServiceEnquiryDialog({ 
  open, 
  onOpenChange, 
  service,
  isOpen,
  onClose: legacyOnClose,
  serviceName
}: ServiceEnquiryDialogProps) {
  // Support both prop patterns
  const isDialogOpen = open !== undefined ? open : isOpen ?? false;
  const serviceName_final = service || serviceName || 'Our Services';
  
  const handleOpenChange = (newOpen: boolean) => {
    if (onOpenChange) {
      onOpenChange(newOpen);
    } else if (!newOpen && legacyOnClose) {
      legacyOnClose();
    }
  };
  
  const onClose = () => handleOpenChange(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would typically send the data to your backend
    console.log('Enquiry submitted for:', serviceName_final, formData);
    
    toast.success('Enquiry Sent!', {
      description: 'We\'ll get back to you within 24 hours.',
    });
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    });
    
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white dark:bg-neutral-900">
        <DialogHeader>
          <DialogTitle className="text-2xl">Enquire About {serviceName_final}</DialogTitle>
          <DialogDescription className="text-neutral-600 dark:text-neutral-400">
            Fill in your details and we'll get back to you within 24 hours.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="bg-neutral-50 dark:bg-neutral-800"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
              className="bg-neutral-50 dark:bg-neutral-800"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="060 555 3501"
              className="bg-neutral-50 dark:bg-neutral-800"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Company Name (Optional)</Label>
            <Input
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company"
              className="bg-neutral-50 dark:bg-neutral-800"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your requirements..."
              rows={4}
              className="bg-neutral-50 dark:bg-neutral-800"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-900"
            >
              Send Enquiry
              <Send className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
