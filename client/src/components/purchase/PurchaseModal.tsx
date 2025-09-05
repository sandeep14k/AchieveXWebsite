import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Check, Tag, CreditCard } from 'lucide-react';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: {
    name: string;
    price: string;
    features: string[];
    classLevel: string;
  } | null;
}

export function PurchaseModal({ isOpen, onClose, course }: PurchaseModalProps) {
  const [referralCode, setReferralCode] = useState('');
  const [isValidatingReferral, setIsValidatingReferral] = useState(false);
  const [referralDiscount, setReferralDiscount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const { userProfile } = useAuth();
  const { toast } = useToast();

  if (!course) return null;

  const basePrice = parseFloat(course.price.replace('₹', '').replace(',', ''));
  const discountAmount = (basePrice * referralDiscount) / 100;
  const finalPrice = basePrice - discountAmount;

  const validateReferralCode = async () => {
    if (!referralCode.trim()) {
      setReferralDiscount(0);
      return;
    }

    setIsValidatingReferral(true);
    
    // Simulate API call to validate referral code
    setTimeout(() => {
      // For demo purposes, any non-empty code gives 10% discount
      if (referralCode.trim().length >= 6) {
        setReferralDiscount(10);
        toast({
          title: 'Referral Code Applied!',
          description: 'You saved 10% on your purchase.',
        });
      } else {
        setReferralDiscount(0);
        toast({
          title: 'Invalid Referral Code',
          description: 'Please check your referral code and try again.',
          variant: 'destructive',
        });
      }
      setIsValidatingReferral(false);
    }, 1000);
  };

  const handlePurchase = async () => {
    setIsProcessing(true);

    try {
      // Here you would integrate with your payment processor (Stripe, Razorpay, etc.)
      // For now, we'll simulate the purchase
      
      setTimeout(() => {
        toast({
          title: 'Purchase Successful!',
          description: `Welcome to ${course.name}! You'll receive an email with access details.`,
        });
        
        // Generate referral code for user if they don't have one
        if (userProfile && !userProfile.referralCode) {
          toast({
            title: 'Your Referral Code',
            description: `Share code "${userProfile.name?.toUpperCase()}123" with friends for rewards!`,
          });
        }
        
        setIsProcessing(false);
        onClose();
      }, 2000);

    } catch (error) {
      toast({
        title: 'Purchase Failed',
        description: 'There was an error processing your payment. Please try again.',
        variant: 'destructive',
      });
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">Complete Your Purchase</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Course Summary */}
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{course.name}</h3>
                  <p className="text-muted-foreground">For {course.classLevel}</p>
                </div>
                <Badge variant="secondary">4 Months</Badge>
              </div>
              
              <ul className="space-y-2 mb-4">
                {course.features.slice(0, 4).map((feature, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <Check className="h-4 w-4 text-accent mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Referral Code */}
          <div>
            <Label htmlFor="referralCode" className="text-sm font-medium">
              Referral Code <span className="text-muted-foreground">(Optional)</span>
            </Label>
            <div className="flex gap-2 mt-1">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="referralCode"
                  type="text"
                  placeholder="Enter referral code"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                  className="pl-10"
                  data-testid="input-referral-code"
                />
              </div>
              <Button
                variant="outline"
                onClick={validateReferralCode}
                disabled={isValidatingReferral}
                data-testid="button-validate-referral"
              >
                {isValidatingReferral ? 'Checking...' : 'Apply'}
              </Button>
            </div>
            {referralDiscount > 0 && (
              <p className="text-sm text-green-600 mt-1">
                ✓ {referralDiscount}% discount applied!
              </p>
            )}
          </div>

          {/* Price Breakdown */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Course Price</span>
                  <span>₹{basePrice.toLocaleString()}</span>
                </div>
                {referralDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Referral Discount ({referralDiscount}%)</span>
                    <span>-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{finalPrice.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Button */}
          <Button
            onClick={handlePurchase}
            disabled={isProcessing}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-4 text-lg font-bold"
            data-testid="button-complete-purchase"
          >
            <CreditCard className="mr-2 h-5 w-5" />
            {isProcessing ? 'Processing...' : `Pay ₹${finalPrice.toLocaleString()}`}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Secure payment powered by industry-standard encryption. 
            Your payment information is never stored on our servers.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}