package com.pfa.planningservice.client;

import com.pfa.planningservice.dto.CultureDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.HttpHeaders;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.List;

@FeignClient(name = "culture-service", url = "${kong.gateway.url:http://localhost:8000}/api/cultures")
public interface CultureServiceClient {

    @GetMapping("/parcel/{parcelId}")
    List<CultureDTO> getCulturesByParcelId(@PathVariable("parcelId") Long parcelId, @RequestHeader(HttpHeaders.AUTHORIZATION) String token);
}
