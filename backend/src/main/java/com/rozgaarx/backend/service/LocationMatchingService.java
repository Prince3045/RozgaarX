package com.rozgaarx.backend.service;

import com.rozgaarx.backend.entity.Job;
import com.rozgaarx.backend.entity.WorkerProfile;
import org.springframework.stereotype.Service;

/**
 * Shared geospatial matching logic for pairing jobs and workers by live coordinates or area text.
 */
@Service
public class LocationMatchingService {

    public static final double DEFAULT_RADIUS_KM = 15.0;

    public double calculateDistanceKm(double lat1, double lon1, double lat2, double lon2) {
        double earthRadius = 6371.0;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return earthRadius * c;
    }

    public boolean isWorkerNearJob(WorkerProfile worker, Job job) {
        if (worker == null || job == null) {
            return false;
        }
        if (job.getCategory() == null || worker.getSkill() == null
                || !job.getCategory().equalsIgnoreCase(worker.getSkill())) {
            return false;
        }

        if (job.getLatitude() != null && job.getLongitude() != null
                && worker.getLatitude() != null && worker.getLongitude() != null) {
            double dist = calculateDistanceKm(
                    job.getLatitude(), job.getLongitude(),
                    worker.getLatitude(), worker.getLongitude()
            );
            return dist <= DEFAULT_RADIUS_KM;
        }

        if (job.getLocation() == null || worker.getLocation() == null) {
            return false;
        }
        String workerLoc = worker.getLocation().trim().toLowerCase();
        String jobLoc = job.getLocation().trim().toLowerCase();
        return !workerLoc.isEmpty() && !jobLoc.isEmpty()
                && (workerLoc.contains(jobLoc) || jobLoc.contains(workerLoc));
    }

    /**
     * Returns distance in km when both job and worker have coordinates, or Double.MAX_VALUE otherwise.
     */
    public double distanceOrMax(WorkerProfile worker, Job job) {
        if (job.getLatitude() != null && job.getLongitude() != null
                && worker.getLatitude() != null && worker.getLongitude() != null) {
            return calculateDistanceKm(
                    job.getLatitude(), job.getLongitude(),
                    worker.getLatitude(), worker.getLongitude()
            );
        }
        return Double.MAX_VALUE;
    }
}
