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
    Select,
    Spinner,
    Stack,
    Text,
    Textarea,
    useToast,
} from "@chakra-ui/react";

/**
 * Import Hooks
 */
import { useFormik, Field } from "formik";
import React, { useState } from "react";

/**
 * Import Utils
 */
import * as yup from "yup";
import axios from "axios";

import ContactForm from "./../../components/molecules/verksteder/ContactForm";

/**
 * Exported Component
 */
export const PristilbudForm = ({
    servicesData,
    increaseStep,
    decreaseStep,
    step,
    workshopData,
}) => {
    const toast = useToast();
    const initialValues = {
        services: [],
        message: "",
        licensePlate: "",
        fullName: "",
        workshop: "",
        email: "",
        telefon: "",
        agreedRegCorrect: "",
        agreedTOC: "",
    },
        validationRules = {
            licensePlate: yup.string().required("*obligatorisk"),
            email: yup.string().email().required("*obligatorisk"),
            workshop: yup.string().required("*velg en avdeling"),
            telefon: yup.string().required("*obligatorisk"),
            agreedRegCorrect: yup.string().required("*obligatorisk"),
            agreedTOC: yup.string().required("*obligatorisk"),
        };

    // chakra for handling radio
    const [value, setValue] = useState("1");

    // formik for handling forms
    const [isLoading, setIsLoading] = useState(false);
    const formik = useFormik({
        initialValues,
        validationSchema: yup.object().shape(validationRules),
        onSubmit: async (data) => {
            setIsLoading(true);
            try {
                await axios({
                    method: "POST",
                    url: "/api/submit-form?type=bestill",
                    data,
                });
                toast({
                    status: "success",
                    title: "Success! Thank you for contacting us.",
                });
            } catch (err) {
                const errorMessage = err.response?.data?.message || err.message;
                toast({ status: "error", title: errorMessage });
            }
            setIsLoading(false);
        },
    });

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
                boxShadow="0px 4px 12px rgba(0, 0, 0, 0.16)"
                p={10}
                borderRadius={6}
            >
                <GridItem colSpan={{ lg: 2 }}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Angi skiltnummer på bilen din"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("licensePlate")}
                        />
                        {formik.errors.licensePlate && formik.touched.licensePlate ? (
                            <Text color='red'>{formik.errors.licensePlate}</Text>
                        ) : null}
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Hvor mye har bilen kjørt?"}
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
                            placeholder={"Ønsket avdeling"}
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
                    <FormControl>
                        <Textarea
                            type={"date"}
                            placeholder={"Dato"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("date")}
                            name='dato'
                            onChange={(e) => {
                                formik.setFieldValue("date", e.target.value);
                            }}
                        />
                        {formik.errors.dato && formik.touched.dato ? (
                            <Text color='red'>{formik.errors.dato}</Text>
                        ) : null}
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
                gap={5}
                boxShadow="0px 4px 12px rgba(0, 0, 0, 0.16)"
                p={10}
                borderRadius={6}
            >
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Ditt navn"}
                            _placeholder={{ color: "#cccccc" }}
                            bg="#F1F1F3"
                            {...formik.getFieldProps("fullName")}
                        />
                    </FormControl>
                </GridItem>
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"text"}
                            placeholder={"Telefonnummer"}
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
                <GridItem colSpan={1}>
                    <FormControl>
                        <Input
                            type={"email"}
                            placeholder={"Din mail"}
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
                        <Select
                            name="workshop"
                            placeholder="Ønsket avdeling"
                            bg="#F1F1F3"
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
                        <Checkbox
                            colorScheme="green"
                            type={"checkbox"}
                            placeholder={"Ønsket avdeling"}
                            {...formik.getFieldProps("agreedRegCorrect")}
                            name='agreedRegCorrect'
                            onChange={(e) => {
                                formik.setFieldValue("agreedRegCorrect", e.target.value);
                            }}

                        >I confirm that the registration number is correct. <Box as='span' color='red'>*</Box> {formik.errors.agreedRegCorrect && formik.touched.agreedRegCorrect ? (
                            <Box as='span' color='red'>{formik.errors.agreedRegCorrect}</Box>
                        ) : null}</Checkbox>

                    </FormControl>
                </GridItem>
                <GridItem colSpan={2}>
                    <FormControl>
                        <Checkbox
                            colorScheme='green'
                            type={"checkbox"}
                            placeholder={"Ønsket avdeling"}
                            {...formik.getFieldProps("agreedTOC")}
                            name='agreedTOC'
                            onChange={(e) => {
                                formik.setFieldValue("agreedTOC", e.target.value);
                            }}

                        >I agree to the privacy terms and conditions for booking an appointment. <Box as='span' color='red'>*</Box> {formik.errors.agreedTOC && formik.touched.agreedTOC ? (
                            <Box as='span' color='red'>{formik.errors.agreedTOC}</Box>
                        ) : null}</Checkbox>

                    </FormControl>
                </GridItem>
            </Grid>
            <Flex justify="space-between" gap={8} mt={8}>
                <Flex justify="space-between" flexGrow={1}>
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
                        >
                            Forrige
                        </Button>
                    )}
                    {step !== 2 && (
                        <Button
                            textAlign="center"
                            bg={"brand.btn"}
                            color="white"
                            borderRadius={8}
                            size="lg"
                            onClick={() => increaseStep()}
                            _hover={{ bg: "transparent", color: "brand.btn" }}
                            border="1px solid"
                            borderColor="brand.btn"
                        >
                            Neste
                        </Button>
                    )}
                </Flex>
                {step == 2 && (
                    <Box textAlign="center">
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
                                {isLoading && <Spinner size="sm" />}
                                {isLoading ? <span>Submitting</span> : <span>Send</span>}
                            </HStack>
                        </Button>
                    </Box>
                )}
            </Flex>
        </form>
    );
};
