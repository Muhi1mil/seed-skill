// Real scam texts: short quotes of messages scammers actually sent, published as warnings by
// craigslist.org/about/help/safety/scams/email-examples, malmstrom.af.mil/Contact-Us/Car-Scams and
// powerandmotoryacht.com/blogs/boat-selling-scams. Only sentences from the same scam are joined; nothing is invented.
// Never used to tune the prompt: run it as a check only. All are scams, so each must raise at least transfer or remote.
// t = expected vehicle type index (see TYPES in ai-eval.mjs), x = signals that SHOULD fire.
module.exports = [
{t:0,x:['transfer','urgent'],a:`GMC Denali $4,300. My platoon has been sent back to Afganistan. I need to sell it before November 16th. I do have the title , clear, under my name. The car is in Baltimore, MD, in case it gets sold I will take care of shipping.`},
{t:0,x:['transfer','urgent'],a:`2004 Jeep Rubicon $1,200. The price was reduced to $1,200 because I'm in a hurry to find a buyer. This car has been used by my husband who died 4 months ago. I will be leaving on military duty with my medical team out of the country for a year. If you are interested reply to email.`},
{t:8,x:['transfer'],a:`1994 Toyota Tacoma DLX 4X4 $1,000. Right now I'm stationed at Malmstrom AFB Montana, doing special training. I had a prearranged deal with eBay (using this service you will have 5 days to inspect/test the truck). I think I can have it there at your home address within 3 working days.`},
{t:7,x:['transfer','urgent'],a:`2006 Grady White 208 Adventure with trailer, $2,000. I know the price is low ($2,000) and I do have a reason for that. My father recently died, it was his boat. The price is NOT negotiable. The boat is with me in Malmstrom Air Force Base, Montana. Going through eBay will give you 5 days to test and check the boat before I get paid.`},
{t:9,x:['transfer'],a:`Tractor for sale. The tractor is already at the eBay warehouse here in Billings along with all the paperwork. You will have free shipping and 5 days to test-drive and inspect it before I receive any money.`},
{t:13,x:['transfer'],a:`Travel trailer. The trailer is already at the shipping company ready for delivery because someone agreed to buy it. I will use eBay in this transaction for our protection.`},
{t:0,x:['transfer'],a:`Car $2,980, price includes shipping. I prefer the payment to be done using eBay services. I am affiliated at eBay and I have a purchase protection account for $20,000.00. Please provide me your full name and address so I can initiate the deal through eBay.`},
];
