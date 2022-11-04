/**
 * Import UI Components
 */
import { Box, Button, Checkbox, Flex, FormControl, FormLabel, Grid, GridItem, HStack, Image, Input, Link, Select, Spinner, Text, Textarea, useToast } from "@chakra-ui/react";

/**
 * Import Hooks
 */
import { useFormik, Field } from "formik";
import React, { useState } from "react";
import { Image as NextImage } from 'next/image';
/**
 * Import Utils
 */
import * as yup from "yup";
import axios from "axios";
import { useRouter } from "next/router";
import InputDatePicker from "./InputDatePicker";

/**
 * Exported Component
 */
export const HeroFormMultistep = ({
    servicesData,
    increaseStep,
    decreaseStep,
    step,
    workshopData,
    path = ''
}) => {
    const toast = useToast();

    // React Datepicker
    const [startDate, setStartDate] = useState(null);

    const initialValues = {
        services: [],
        message: "",
        licensePlate: "",
        fullName: "",
        workshop: "",
        email: "",
        telefon: "",
        date: "",
        agreedTOC: false,
    },
        validationRules = {
            licensePlate: yup.string().required("*obligatorisk"),
            email: yup.string().email().required("*obligatorisk"),
            telefon: yup.string().required("*obligatorisk"),
            workshop: yup.string().required("*velg en avdeling"),
            agreedTOC: yup.boolean().oneOf([true], '*obligatorisk'),
        };

    // chakra for handling radio
    const [value, setValue] = useState("1");


    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter()
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            data.date = `${startDate.getDate()}/${startDate.getMonth() + 1
                }/${startDate.getFullYear()}`;
            //console.log(data)
            setIsLoading(true);
            try {
                await axios({
                    method: "POST",
                    url: "/api/submit-form?type=heroBestill",
                    data,
                });
                router.push("/takk-for-bestilling")
            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message;
                toast({ status: "error", title: errorMessage });
            }
            setIsLoading(false);
        },
    });
    const stepOne = () => {
        formik.setTouched({ ...formik.touched, ['licensePlate']: true, ['email']: true, ['telefon']: true, ['agreedTOC']: true });
        if (!formik.errors.licensePlate && formik.touched.licensePlate) {
            increaseStep();
        }
    };

    return (
        <form onSubmit={formik.handleSubmit}>
            <Grid
                display={step === 1 ? "grid" : "none"}
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={5}
                borderRadius={6}
            >
                <GridItem colSpan={1}>
                    <FormControl>
                        <InputDatePicker setStartDate={setStartDate} startDate={startDate} />
                        {formik.errors.dato && formik.touched.dato ? (
                            <Text color='red'>{formik.errors.dato}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Skiltnummer"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("licensePlate")}
                            name='licensePlate'
                        />
                        {formik.errors.licensePlate && formik.touched.licensePlate ? (
                            <Text color='red'>{formik.errors.licensePlate}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"email"}
                            placeholder={"Mail"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("email")}
                            name='email'
                        />
                        {formik.errors.email && formik.touched.email ? (
                            <Text color='red'>{formik.errors.email}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Telefon"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("telefon")}
                            name='telefon'
                        />
                        {formik.errors.telefon && formik.touched.telefon ? (
                            <Text color='red'>{formik.errors.telefon}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl textAlign='left'>
                        <Checkbox
                            colorScheme='green'
                            type={"checkbox"}
                            placeholder={"Ønsket avdeling"}
                            {...formik.getFieldProps("agreedTOC")}
                            name='agreedTOC'
                        >Jeg godkjenner <Link href='/personvern'>personvern & vilkårene</Link> for å bestille time. <Box as='span' color='red'>*</Box> {formik.errors.agreedTOC && formik.touched.agreedTOC ? (
                            <Box as='span' color='red'>{formik.errors.agreedTOC}</Box>
                        ) : null}</Checkbox>

                    </FormControl>
                </GridItem>
            </Grid>
            <Grid
                display={step === 2 ? "grid" : "none"}
                templateColumns={{
                    base: `repeat(${1}, 1fr)`,
                    sm: `repeat(${1}, 1fr)`,
                    md: `repeat(${2}, 1fr)`,
                    lg: `repeat(${2}, 1fr)`,
                }}
                gap={3}
                className='serviceCheckbox'
            >
                <GridItem colSpan={2}>
                    <FormLabel color={"sectionText.500"}>Velg Service</FormLabel>
                    <FormControl>
                        <Grid
                            color="sectionText.500"
                            templateColumns={{
                                base: `repeat(${1}, 1fr)`,
                                sm: `repeat(${2}, 1fr)`,
                                md: `repeat(${3}, 1fr)`,
                                lg: `repeat(${4}, 1fr)`,
                            }}
                            gap={4}
                            my={5}
                        >
                            {servicesData?.map((service) => (
                                <GridItem key={service?.id}>
                                    <Checkbox
                                        value={service?.name}
                                        height="100%"
                                        width="100%"
                                        onChange={(e) => {
                                            const service = e.target.value,
                                                checked = e.target.checked;
                                            if (checked) {
                                                formik.setFieldValue("services", [
                                                    ...formik.values.services,
                                                    service,
                                                ]);
                                            } else {
                                                formik.setFieldValue(
                                                    "services",
                                                    formik.values.services.filter((el) => el !== service)
                                                );
                                            }
                                        }}
                                    >
                                        <Flex gap={2}
                                            p={3}
                                            align="center"
                                            borderRadius="8px"
                                            height="100%"
                                            width="100%"
                                            boxShadow='0px 10px 12px -3px rgba(0, 0, 0, 0.1), 0px 4px 6px -2px rgba(0, 0, 0, 0.05)'
                                        >
                                            <Flex borderRadius={100} width='25px' height='25px'>
                                                <Image as={NextImage} src={`${path}${service?.imageIcon2}`} alt=''></Image>
                                            </Flex>
                                            <Text
                                                fontSize={{ base: 13, lg: 14 }}
                                                color="#262125"
                                                fontWeight={400}
                                            >
                                                {service?.name}
                                            </Text>
                                        </Flex>
                                    </Checkbox>
                                </GridItem>
                            ))}
                        </Grid>
                    </FormControl>
                </GridItem>
                <GridItem colSpan={2}>
                    <FormControl>
                        <FormLabel color={"sectionText.500"}>Velg avdeling</FormLabel>
                        <Select
                            name="workshop"
                            placeholder="Velg avdeling"
                            onChange={(e) => {
                                formik.setFieldValue("workshop", e.target.value);
                            }}
                        >
                            {workshopData?.map((workshop) => (
                                <option key={workshop?.id} value={workshop?.slug}>
                                    {workshop?.name}
                                </option>
                            ))}
                        </Select>
                        {formik.errors.workshop && formik.touched.workshop ? (
                            <Text color='red'>{formik.errors.workshop}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={2}>
                    <FormControl>
                        <FormLabel color={"sectionText.500"}>Beskjed</FormLabel>
                        <Textarea
                            // onChange={handleInputChange}
                            placeholder={"Skriv her"}
                            size="sm"
                            borderRadius={6}
                            bg={"inputBg"}
                            color={"color"}
                            name='message'
                            {...formik.getFieldProps("message")}
                        />
                    </FormControl>
                </GridItem>
            </Grid>
            <Flex justify="center" mt={8}>
                <Flex justify="center">
                    {step > 1 && (
                        <Button
                            textAlign="center"
                            bg={"#ffffff"}
                            color="brand.btn"
                            borderRadius={8}
                            size="lg"
                            onClick={() => decreaseStep()}
                            _hover={{ bg: "brand.btn", color: "white" }}
                            border="1px solid"
                            borderColor="brand.btn"
                            mr={6}
                        >Forrige
                        </Button>
                    )}
                    {step !== 2 && (
                        <Button
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            onClick={() => { stepOne(); }}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >Bestill time
                        </Button>
                    )}
                </Flex>
                {step == 2 && (
                    <Box textAlign="center">
                        {!isLoading ?
                            <Button
                                type="submit"
                                textAlign="center"
                                bg={"brand.btn"}
                                color="white"
                                borderRadius={8}
                                size="lg"
                                onClick={formik.handleSubmit}
                                _hover={{ bg: "transparent", color: "brand.btn" }}
                                border="1px solid"
                                borderColor="brand.btn"
                            >
                                <HStack>
                                    <span>Send</span>
                                </HStack>
                            </Button>
                            :
                            <Button
                                textAlign="center"
                                bg={"brand.btn"}
                                color="white"
                                borderRadius={8}
                                size="lg"
                                opacity={.7}
                                _hover={{ bg: "transparent", color: "brand.btn" }}
                                border="1px solid"
                                borderColor="brand.btn"
                            >
                                <HStack>
                                    <Spinner size="sm" />
                                    <span>Sending...</span>
                                </HStack>
                            </Button>
                        }
                    </Box>
                )}
            </Flex>
        </form>
    );
};
