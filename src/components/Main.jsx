import {
    Box,
    Button,
    Container,
    Stack,
    Typography,
    Card,
    CardContent,
} from "@mui/material";
import Crad from "../components/Crad";
import New from "../components/New";

import icn1 from "../assets/Vector (20).png";
import icn2 from "../assets/Vector (21).png";
import icn3 from "../assets/Vector (22).png";
import icn4 from "../assets/Vector (23).png";
import icn5 from "../assets/Vector (24).png";
import icn6 from "../assets/Vector (25).png";
import icn7 from "../assets/Vector (26).png";
import icn8 from "../assets/Vector (27).png";
import icn9 from "../assets//5a3855d889a208 1.png";

export default function Main() {
    return (
        <>
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 5,
                    }}
                >
                    <Stack spacing={3}>
                        <Typography
                            variant="h3"
                            fontWeight="bold"
                            sx={{ maxWidth: "500px" }}
                        >
                            Семь круглосуточных бригад
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Typography>Выезд в течении</Typography>

                            <Typography sx={{ color: "#4CAF50", fontWeight: "bold" }}>
                                20 минут
                            </Typography>
                        </Box>

                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: "#4CAF50",
                                width: "260px",
                                height: "60px",
                                borderRadius: "20px",
                                textTransform: "none",
                                fontSize: "16px",
                                "&:hover": {
                                    bgcolor: "#43A047",
                                },
                            }}
                        >
                            Вызов нарколога на дом
                        </Button>
                    </Stack>

                    <Box sx={{ position: "relative", display: "flex" }}>
                        <img src={icn1} alt="" />

                        <Box
                            component="img"
                            src={icn2}
                            alt=""
                            sx={{
                                position: "absolute",
                                left: -10,
                                top: -10,
                                zIndex: "-1"
                            }}
                        />

                        <Box
                            component="img"
                            src={icn3}
                            alt=""
                            sx={{
                                position: "absolute",
                                left: 10,
                                top: 80,
                            }}
                        />
                    </Box>
                </Box>
            </Container>

            <Container
                sx={{
                    borderRadius: "20px",
                    boxShadow: 3,
                    bgcolor: "white",
                    p: 4,
                    mt: 5,
                    mb: -15,
                    position: "relative",
                    zIndex: 2,
                }}
                maxWidth="lg"
            >
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    mb={5}
                    textAlign="center"
                >
                    Основные направления клиники
                </Typography>

                <Box sx={{
                    display: "flex",
                    alignItems: "stretch",
                    justifyContent: "space-between",
                    gap: 3,
                    pb: '20px'
                }}>
                    <Card
                        sx={{
                            width: 320,
                            borderRadius: "20px",
                            boxShadow: 3,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        }}
                    >
                        <CardContent sx={{ textAlign: "center" }}>
                            <Box
                                component="img"
                                src={icn7}
                                alt=""
                                sx={{ height: "90px", width: "60px", mx: "auto" }}
                            />

                            <Typography variant="h5" fontWeight="bold" mt={3} mb={2}>
                                Алкоголизм
                            </Typography>

                            <Typography color="text.secondary">
                                методы, направленные на избавление наркозависимого от физической и
                                психологической тяги к наркотикам, а также на уменьшение
                            </Typography>
                        </CardContent>
                    </Card>

                    <Card
                        sx={{
                            width: 320,
                            borderRadius: "20px",
                            boxShadow: 3,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        }}
                    >
                        <CardContent sx={{ textAlign: "center" }}>
                            <Box
                                component="img"
                                src={icn7}
                                alt=""
                                sx={{ height: "90px", width: "60px", mx: "auto" }}
                            />

                            <Typography variant="h5" fontWeight="bold" mt={3} mb={2}>
                                Наркотиче зависим
                            </Typography>

                            <Typography color="text.secondary">
                                методы, направленные на избавление наркозависимого от физической и
                                психологической тяги к наркотикам, а также на уменьшение
                            </Typography>
                        </CardContent>
                    </Card>

                    <Card
                        sx={{
                            width: 320,
                            borderRadius: "20px",
                            boxShadow: 3,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center"
                        }}
                    >
                        <CardContent sx={{ textAlign: "center" }}>
                            <Box
                                component="img"
                                src={icn7}
                                alt=""
                                sx={{ height: "90px", width: "60px", mx: "auto" }}
                            />

                            <Typography variant="h5" fontWeight="bold" mt={3} mb={2}>
                                Созависимость
                            </Typography>

                            <Typography color="text.secondary">
                                методы, направленные на избавление наркозависимого от физической и
                                психологической тяги к наркотикам, а также на уменьшение
                            </Typography>
                        </CardContent>
                    </Card>
                </Box>
            </Container>

            <Box
                sx={{
                    bgcolor: "#06293F",
                    minHeight: "600px",
                    pt: 25,
                    pb: 10,
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            color: "white",
                        }}
                    >
                        <Stack
                            direction="column"
                            alignItems="center"
                            spacing={1}
                        >
                            <img src={icn4} alt="" />

                            <Typography variant="h4" fontWeight="bold">
                                3500
                            </Typography>

                            <Typography>Вылечено пациентов</Typography>
                        </Stack>

                        <Stack
                            direction="column"
                            alignItems="center"
                            spacing={1}
                        >
                            <img src={icn5} alt="" />

                            <Typography variant="h4" fontWeight="bold">
                                541
                            </Typography>

                            <Typography>Поставлено капельниц</Typography>
                        </Stack>

                        <Stack
                            direction="column"
                            alignItems="center"
                            spacing={1}
                        >
                            <Box
                                component="img"
                                src={icn6}
                                alt=""
                                sx={{ width: "60px", height: "60px" }}
                            />

                            <Typography variant="h4" fontWeight="bold">
                                340
                            </Typography>

                            <Typography>Негативных отзывов</Typography>
                        </Stack>
                    </Box>
                </Container>
            </Box>

            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        my: 10,
                        gap: 5,
                    }}
                >
                    <Box sx={{ position: "relative" }}>
                        <Box
                            component="img"
                            src={icn8}
                            alt=""
                            sx={{
                                width: "100%",
                            }}
                        />

                        <Box
                            component="img"
                            src={icn2}
                            alt=""
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                zIndex: -1
                            }}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 4,
                            maxWidth: "600px",
                        }}
                    >
                        <Typography variant="h4" fontWeight="bold">
                            О нашей компании
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.secondary",
                                lineHeight: 1.8,
                            }}
                        >
                            методы, направленные на избавление наркозависимого от
                            физической и психологической тяги к наркотикам, а также
                            на уменьшение методы, направленные на избавление
                            наркозависимого от физической и психологической тяги к
                            наркотикам, а также на уменьшение методы, направленные
                            на избавление наркозависимого от физической и
                            психологической тяги к наркотикам, а также на уменьшение
                        </Typography>

                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: "#4CAF50",
                                width: "260px",
                                height: "60px",
                                borderRadius: "20px",
                                textTransform: "none",
                                fontSize: "16px",
                                "&:hover": {
                                    bgcolor: "#43A047",
                                },
                            }}
                        >
                            Консультация
                        </Button>
                    </Box>
                </Box>
            </Container>

            <Container className="bg-[#00ACB114] h-100">
                <Typography variant="h2" className=" text-center">
                    Наши доктора
                </Typography>
                <Box className="flex items-center justify-between">
                    <Box>
                        <Box className="p-2.5 bg-[#E0E0E0] rounded-2xl">
                            <img src={icn9} alt="" />
                        </Box>
                        <Box className="flex flex-col gap-2 items-center p-2 bg-white rounded-2xl w-50 ml-5 mb-8">
                            <Typography sx={{

                            }}>Евгения Роял</Typography>
                            <Typography className="w-40">Врач кандидатских наук  и технологий</Typography>
                        </Box>
                    </Box>
                    <Box>
                        <Box className="p-2.5 bg-[#D7DEE6] rounded-2xl">
                            <img src={icn9} alt="" />
                        </Box>
                        <Box className="flex flex-col gap-2 items-center p-2 bg-white rounded-2xl w-50 ml-5 mb-8">
                            <Typography sx={{

                            }}>Евгения Роял</Typography>
                            <Typography className="w-40">Врач кандидатских наук  и технологий</Typography>
                        </Box>
                    </Box>
                    <Box>
                        <Box className="p-2.5 bg-[#ECECEC] rounded-2xl">
                            <img src={icn9} alt="" />
                        </Box>
                        <Box className="flex flex-col gap-2 items-center p-2 bg-white rounded-2xl w-50 ml-5 mb-8">
                            <Typography sx={{

                            }}>Евгения Роял</Typography>
                            <Typography className="w-40">Врач кандидатских наук  и технологий</Typography>
                        </Box>
                    </Box>
                    <Box>
                        <Box className="p-2.5 bg-[#D0E2EC] rounded-2xl">
                            <img src={icn9} alt="" />
                        </Box>
                        <Box className="flex flex-col gap-2 items-center p-2 bg-white rounded-2xl w-50 ml-5 mb-8">
                            <Typography sx={{

                            }}>Евгения Роял</Typography>
                            <Typography className="w-40">Врач кандидатских наук  и технологий</Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>

            <Crad />
            <New />
            
        </>
    );
}