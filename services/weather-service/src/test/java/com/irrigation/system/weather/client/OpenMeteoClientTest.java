package com.irrigation.system.weather.client;

import okhttp3.mockwebserver.MockResponse;
import okhttp3.mockwebserver.MockWebServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.test.StepVerifier;

import java.io.IOException;

class OpenMeteoClientTest {

    private MockWebServer mockWebServer;
    private OpenMeteoClient openMeteoClient;

    @BeforeEach
    void setUp() throws IOException {
        mockWebServer = new MockWebServer();
        mockWebServer.start();

        String baseUrl = mockWebServer.url("/").toString();
        openMeteoClient = new OpenMeteoClient(
                WebClient.builder(),
                baseUrl + "forecast",
                baseUrl + "archive",
                5000
        );
    }

    @AfterEach
    void tearDown() throws IOException {
        mockWebServer.shutdown();
    }

    @Test
    void testGetForecast_Successful() {
        mockWebServer.enqueue(new MockResponse()
                .setBody("{\"latitude\": 34.68, \"longitude\": -1.91, \"daily\": {\"time\": [\"2026-02-24\"]}}")
                .addHeader("Content-Type", "application/json"));

        StepVerifier.create(openMeteoClient.getForecast(34.68, -1.91, 15))
                .expectNextMatches(response -> response.getLatitude().equals(34.68))
                .verifyComplete();
    }
}
