package com.pfa.planningservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.HttpHeaders;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import java.util.Map;

@FeignClient(name = "api-gateway-parcel", url = "${kong.gateway.url:http://localhost:8000}/api/parcels")
public interface ParcelServiceClient {
    
    @GetMapping
    java.util.List<Map<String, Object>> getAllParcelles(@RequestHeader(HttpHeaders.AUTHORIZATION) String token);

    @GetMapping("/{id}")
    Map<String, Object> getParcelle(@PathVariable("id") Long id, @RequestHeader(HttpHeaders.AUTHORIZATION) String token);
}
