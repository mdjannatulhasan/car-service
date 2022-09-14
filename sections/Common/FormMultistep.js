/**
 * Import UI Components
 */
import {
    Box,
    Button,
    Checkbox,
    Flex,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Grid,
    GridItem,
    HStack,
    Image,
    Input,
    Radio,
    RadioGroup,
    Spinner,
    Stack,
    Text,
    Textarea,
    useToast,
} from "@chakra-ui/react"

/**
 * Import Hooks
 */
import { useFormik, Field } from "formik"
import React, { useState } from "react"

/**
 * Import Utils
 */
import * as yup from 'yup'
import axios from "axios"

import ContactForm from './../../components/molecules/verksteder/ContactForm'

/**
 * Exported Component
 */
export const FormMultistep = ({ servicesData }) => {
    const toast = useToast()
    const initialValues = {},
        validationRules = {}

    // chakra for handling radio
    const [value, setValue] = useState('1')

    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false)
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            setIsLoading(true)
            try {
                await axios({
                    method: method,
                    url: api,
                    data,
                })
                if (success.message) toast({ status: "success", title: success.message })
                if (success.redirect) push(success.redirect)
            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message
                toast({ status: "error", title: errorMessage })
            }
            setIsLoading(false)
        },
    })

    return (
        <form onSubmit={formik.handleSubmit}>
            {/* render form inputs */}
            <Grid templateColumns={{ base: `repeat(${1}, 1fr)`, sm: `repeat(${1}, 1fr)`, md: `repeat(${2}, 1fr)`, lg: `repeat(${2}, 1fr)` }} gap={10}>
                <GridItem colSpan={2}>
                    <FormControl >
                        <Grid color='sectionText.500' templateColumns={{ base: `repeat(${2}, 1fr)`, sm: `repeat(${2}, 1fr)`, md: `repeat(${3}, 1fr)`, lg: `repeat(${4}, 1fr)` }} gap={10} my={5}>
                            {servicesData?.data.map(service => <GridItem key={service?.id}>
                                <Checkbox value='' id={4} key={5} height='100%' width='100%'>
                                    <Flex direction='column' justify='center' align='center' boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' p='30px' borderRadius='8px' height='100%' width='100%'>
                                        <Box bg='brand.400' display='inline-flex' justifyContent='center' alignItems='center' borderRadius={100} height='80px' width='80px' p={4}>
                                            <Image src={`../${service?.imageIcon}`} alt='' />
                                        </Box>
                                        <Text fontSize={22} color='#262125' fontWeight={500} mt={4}>{service?.name}</Text>
                                    </Flex>
                                </Checkbox>
                            </GridItem>)}
                        </Grid>
                    </FormControl>
                </GridItem>
                <GridItem colSpan={2}>
                    <FormControl >
                        <FormLabel color={'sectionText.500'}>Comment</FormLabel>
                        <Textarea
                            // onChange={handleInputChange}
                            placeholder={'field.placeholder'}
                            size='sm'
                            borderRadius={6}
                            bg={'inputBg'}
                            color={'color'}
                        />
                    </FormControl>
                </GridItem>
            </Grid>
            <Box textAlign='center'>
                <Button type="submit" mt={10} textAlign='center' bg={'brand.btn'} color='white' borderRadius={100} size="lg" onClick={formik.handleSubmit} _hover={{ bg: 'transparent', color: 'brand.btn' }} border='1px solid' borderColor='brand.btn'>
                    <HStack>
                        {isLoading && <Spinner size="sm" />}
                        {isLoading ? <span>Submitting</span> : <span>Next</span>}
                    </HStack>
                </Button>
            </Box>
            <Box boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.14), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)' p={10} mt={10} borderRadius={8}>
                <Text color='#4B4B4B' fontSize={24} fontWeight={500}>License number</Text>
                <Text color='#4B4B4B' fontSize={18} fontWeight={300} my={6}>Leave the work to a professional dealer and expect a higher selling price than if you sell privately.Leave the work to a professional dealer.</Text>
                <Text color='#4B4B4B' fontSize={20} fontWeight={500}>REGISTRATIONNUMBER (Pa din bill)</Text>
            </Box>

            <Box textAlign='center'>
                <Button type="submit" mt={10} textAlign='center' bg={'brand.btn'} color='white' borderRadius={100} size="lg" onClick={formik.handleSubmit} _hover={{ bg: 'transparent', color: 'brand.btn' }} border='1px solid' borderColor='brand.btn'>
                    <HStack>
                        {isLoading && <Spinner size="sm" />}
                        {isLoading ? <span>Submitting</span> : <span>Next</span>}
                    </HStack>
                </Button>
            </Box>
            <ContactForm></ContactForm>
        </form>
    )
}
