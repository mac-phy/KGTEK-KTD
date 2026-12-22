import { company } from './company'

export const whatsappUrl = (message?: string) =>
  message ? `${company.whatsappHref}?text=${encodeURIComponent(message)}` : company.whatsappHref

export const quoteMessage = (productName: string) =>
  `Hello KG TEK LTD, I am interested in the ${productName}. Kindly provide a quotation and more information about its availability.`

export const leasingMessage = (productName: string) =>
  `Hello KG TEK LTD, I am interested in leasing the ${productName}. Kindly provide your leasing terms and quotation.`

export const generalQuoteMessage = () =>
  'Hello KG TEK LTD, I would like a quotation for a Kyocera printer. Kindly share more information about your available models.'

export const quoteUrl = (productName?: string) =>
  whatsappUrl(productName ? quoteMessage(productName) : generalQuoteMessage())

export const leasingUrl = (productName: string) => whatsappUrl(leasingMessage(productName))
