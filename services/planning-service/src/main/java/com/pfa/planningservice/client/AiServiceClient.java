package com.pfa.planningservice.client;

import com.pfa.planningservice.dto.AiPredictionRequestDTO;
import com.pfa.planningservice.dto.AiPredictionResponseDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "ai-service", url = "${ai.service.url:http://ai-service:8084}")
public interface AiServiceClient {

    @PostMapping("")
    AiPredictionResponseDTO predict15Days(@RequestBody AiPredictionRequestDTO request);
}
